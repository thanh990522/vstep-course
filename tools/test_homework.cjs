// Run with --audio to test the real external MP3 files as well.
const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright");

const origin = "http://localhost/vstep-course/";
const root = path.resolve(__dirname, "..");
const directory = "homework/unit-01/";
const files = new Set(["units/unit-01-personality.html",
  "homework/style.css", "homework/homework.js",
  ...["index.html", "listening.js", "reading.js"].map(f => directory + f)]);

async function run(browser, live) {
  const page = await browser.newPage();
  const errors = [];
  // Inspect actual media positions, including seeks inside a long recording.
  await page.addInitScript(() => {
    const NativeAudio = Audio;
    window.Audio = class extends NativeAudio {
      constructor() { super(); window.recording = this; }
    };
  });
  page.on("pageerror", e => errors.push(e.message));
  await page.route("**/*", route => {
    const url = route.request().url();
    if (live && /^https:\/\/(dethitracnghiem\.vn|lamtracnghiem\.com)\/wp-content\/uploads\/.+\.mp3$/.test(url)) {
      return route.continue();
    }
    const file = url.slice(origin.length);
    if (url.startsWith(origin) && files.has(file)) return route.fulfill({path:path.join(root,file)});
    return route.abort();
  });
  await page.addInitScript(() => {
    let offset = 0;
    const now = Date.now;
    Date.now = () => now() + offset;
    window.advance = seconds => { offset += seconds * 1000; document.dispatchEvent(new Event("visibilitychange")); };
  });
  await page.goto(origin + "units/unit-01-personality.html");
  await page.click("a[href*=homework]");
  await page.waitForURL(origin + directory + "index.html");
  assert.equal(await page.locator("#tracks li").count(), 7);
  assert.equal(await page.locator("#tracks a[href*='.mp3#t=']").count(), 7);
  assert.equal(await page.locator("#texts li").count(), 4);
  assert.doesNotMatch(await page.locator("#texts").textContent(), /undefined/);
  const links = await page.locator(".sources a").evaluateAll(els => els.map(e => new URL(e.href).hostname));
  assert.deepEqual([...new Set(links)].sort(), ["dethitracnghiem.vn","lamtracnghiem.com"]);
  assert.doesNotMatch(await page.locator("#tracks").textContent(), /undefined/);
  const datasets = await page.evaluate(() => ({listening:LISTENING,reading:READING}));
  for (const [skill, blocks] of Object.entries(datasets)) {
    const listening = skill === "listening";
    const sizes = listening ? [1,1,1,1,1,1,1,1,4,4,4,5,5,5] : [10,10,10,10];
    assert.deepEqual(blocks.map(b => b.questions.length), sizes);
    const items = blocks.flatMap(b => b.questions);
    const total = items.length;
    const distribution = [0,1,2,3].map(i => items.filter(q => q.answer === i).length);
    assert(Math.max(...distribution)-Math.min(...distribution) <= 1);
    assert.equal(new Set(items.map(q => q.question)).size, total);
    for (const b of blocks) {
      assert.match(b.url, /^https:\/\/(dethitracnghiem\.vn|lamtracnghiem\.com)\//);
      assert(b.source && b.original && b.focus);
      if (listening) {
        assert.match(b.track, /^https:\/\/(dethitracnghiem\.vn|lamtracnghiem\.com)\/wp-content\/uploads\/.+\.mp3$/);
        assert(b.start >= 0 && b.end > b.start);
      }
      if (!listening) {
        const wc = b.paragraphs.join(" ").split(/\s+/).length;
        assert(wc >= 400 && wc <= 500);
      }
      for (const q of b.questions) {
        assert.equal(new Set(q.options).size,4);
        assert(q.options[q.answer] && q.explain);
        assert(listening ? q.cue >= b.start && q.cue < b.end : q.cue >= 0 && q.cue <= b.paragraphs.length);
      }
    }

    const open = () => page.click('[data-open="' + skill + '"]');
    await open();
    assert.equal(await page.locator("#numbers button").count(),total);
    await page.click("#submit");
    assert.match(await page.textContent("#message"), new RegExp(total + " câu"));
    await page.click('[value="cancel"]');
    assert.equal(await page.locator(".feedback, .insight").count(),0);

    for (let i=0; i<blocks.length; i++) {
      const block = blocks[i];
      assert.equal(await page.textContent("#material h2"),block.title);
      if (listening && live) {
        await page.click("#play");
        await page.waitForFunction(() => +document.querySelector("#seek").value > 0 ||
          document.querySelector("#notice a"), null, {timeout:48000});
        assert.equal(await page.textContent("#notice"), "", block.track);
        const recording = await page.evaluate(() => [window.recording.currentTime,window.recording.duration]);
        assert(recording[0] >= block.start && recording[0] < block.end && recording[1] >= block.end, String(recording));
        await page.click("#play");
        assert.equal(await page.getAttribute("#play","data-playing"),"false");
        await page.evaluate(() => {
          const s = document.querySelector("#seek");
          s.value = s.max - 0.4;
          s.dispatchEvent(new Event("input"));
        });
        await page.click("#play");
        await page.waitForFunction(() => document.querySelector("#play").dataset.playing === "false"
          && document.querySelector("#seek").value === "0",null,{timeout:35000});
        console.log("PASS audio", i+1,block.track);
      } else if (listening && i === 0) {
        await page.click("#play");
        await page.locator("#notice a").waitFor();
        assert.match(await page.getAttribute("#notice a","href"),/\.mp3#t=\d+(?:\.\d+)?,\d+(?:\.\d+)?$/);
      }
      for (const q of block.questions) await page.check('#q'+q.index+' input[value="'+q.answer+'"]');
      if (i===1) {
        await page.reload();
        await open();
        assert.equal(await page.locator("input:checked").count(),sizes[i]);
      }
      await page.click("#next");
    }
    await page.click("#agree");
    await page.waitForSelector("#result");
    assert.match(await page.textContent("#result"),new RegExp(total + "/" + total));
    assert.equal(await page.locator("#numbers .good").count(),total);
    await page.click("#sheet summary");
    await page.click("#n" + (total-1));
    assert.equal(await page.locator("fieldset input:enabled").count(),0);
    assert.equal(await page.locator(".feedback.good").count(),sizes.at(-1));
    assert.match(await page.locator(".insight").textContent(), /Personality/);
    if (!listening) {
      for (const q of items) {
        await page.evaluate(i => document.querySelector("#n"+i).click(),q.index);
        await page.click("#q"+q.index+" .feedback button");
        assert.equal(await page.locator(".passage.focus").count(),q.cue ? 1 : 0);
        if(q.cue) assert.equal(await page.locator("#p"+q.cue+".focus").count(),1);
      }
    } else if (live) {
      await page.click("#q34 .feedback button");
      await page.waitForFunction(()=>document.querySelector("#play").dataset.playing === "true");
      const cue = items.at(-1).cue - 2;
      await page.waitForFunction(c => !recording.paused && !recording.seeking && recording.currentTime > c,cue,{timeout:35000});
      assert(+await page.inputValue("#seek") >= cue - blocks.at(-1).start - 0.1);
    }
    for (const width of [320,375,768,1280]) {
      await page.setViewportSize({width,height:760});
      const fits = await page.evaluate(() => {
        for (const b of document.querySelectorAll("#parts button")) {
          b.click();
          if (document.documentElement.scrollWidth > innerWidth) return false;
        }
        return true;
      });
      assert(fits,skill+" "+width);
    }
    await page.click("#submit");
    await page.click("#agree");
    await page.waitForSelector("#result",{state:"hidden"});
    assert.equal(await page.locator("input:checked").count(),0);
    await page.check('#q0 input[value="'+items[0].answer+'"]');
    await page.click("#sheet summary");
    await page.click("#n1");
    await page.check('#q1 input[value="'+((items[1].answer+1)%4)+'"]');
    await page.evaluate(seconds=>window.advance(seconds), listening ? 2401 : 3601);
    assert.match(await page.textContent("#result"),/Hết giờ/);
    assert.equal(await page.textContent("#count"),"1/"+total+" đúng");
    assert.equal(await page.locator("#numbers .bad").count(),total-1);
    await page.click("#back");
    console.log("PASS",skill,"scoring, saved answers, review, layouts, reset, timeout");
  }
  await page.reload();
  assert.match(await page.textContent("#listeningStatus"),/1\/35/);
  assert.match(await page.textContent("#readingStatus"),/1\/40/);
  assert.deepEqual(errors,[]);
}

(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try { await run(browser,process.argv.includes("--audio")); }
  finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
