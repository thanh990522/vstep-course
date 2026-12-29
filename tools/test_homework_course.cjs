// Run with --audio to play and seek in every distinct remote recording.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const origin = "http://localhost/vstep-course/";
const hosts = ["dethitracnghiem.vn", "lamtracnghiem.com"];
const files = fs.readdirSync(path.join(root,"units")).filter(name=>/^unit-\d\d-.*\.html$/.test(name)).sort();
const audio = process.argv.includes("--audio");
const recordings = new Map();
const papers = {listening: new Set(), reading: new Set()};

async function setup(browser) {
  const context = await browser.newContext();
  await context.route("**/*", route => {
    const url = route.request().url();
    if (audio && /^https:\/\/(dethitracnghiem\.vn|lamtracnghiem\.com)\/wp-content\/uploads\/.+\.mp3$/.test(url)) return route.continue();
    const file = url.slice(origin.length);
    if (url.startsWith(origin) && /^(homework|units)\/[\w./-]+\.(js|html|css)$/.test(file)) {
      return route.fulfill({path:path.join(root,file)});
    }
    return route.abort();
  });
  await context.addInitScript(() => {
    let offset = 0;
    const now = Date.now;
    Date.now = () => now() + offset;
    window.expire = () => { offset += 3700000; document.dispatchEvent(new Event("visibilitychange")); };
    window.Audio = class extends Audio {
      constructor() { super(); window.recording = this; }
    };
  });
  return context;
}

function validate(blocks, skill, url) {
  const listening = skill === "listening";
  const sizes = listening ? [1,1,1,1,1,1,1,1,4,4,4,5,5,5] : [10,10,10,10];
  assert.deepEqual(blocks.map(b=>b.questions.length),sizes);
  assert.deepEqual(blocks.map(b=>b.part), listening ? [1,1,1,1,1,1,1,1,2,2,2,3,3,3] : [1,2,3,4]);
  const items = blocks.flatMap(b=>b.questions);
  assert.equal(new Set(items.map(q=>q.question)).size,items.length,url);
  const counts = [0,1,2,3].map(i=>items.filter(q=>q.answer===i).length);
  assert(Math.max(...counts)-Math.min(...counts)<=1);
  const ids = [];
  blocks.forEach(b=>{
    const source = new URL(b.url);
    assert(source.protocol==="https:" && hosts.includes(source.host));
    assert(b.source && b.original && b.title && b.focus);
    if (listening) {
      assert.match(b.track,/^https:\/\/(dethitracnghiem\.vn|lamtracnghiem\.com)\/wp-content\/uploads\/.+\.mp3$/);
      assert(b.start>=0 && b.end>b.start+5);
      assert.equal(new URL(b.track).host,source.host);
      const prev = recordings.get(b.track);
      if (!prev || prev.end<b.end) recordings.set(b.track,{...b,url});
      ids.push(b.track+"#"+b.start);
    } else {
      assert(b.paragraphs.length && b.paragraphs.every(t=>t.trim().length>0));
      assert(b.paragraphs.join(" ").split(/\s+/).length>=250);
      ids.push(b.paragraphs.join(" "));
    }
    for (const q of b.questions) {
      assert(q.question.trim() && q.explain.length>8 && Number.isInteger(q.answer));
      assert.equal(q.options.length,4);
      assert.equal(new Set(q.options.map(t=>t.trim().toLowerCase())).size,4, q.question);
      assert(q.options.every(t=>t.trim()) && q.options[q.answer]);
      assert(listening ? q.cue>=b.start && q.cue<b.end :
        Number.isInteger(q.cue) && q.cue>=0 && q.cue<=b.paragraphs.length, q.question);
    }
  });
  assert.equal(new Set(ids).size,ids.length);
  const fingerprint = ids.sort().join("|");
  assert(!papers[skill].has(fingerprint), "Repeated paper at "+url);
  papers[skill].add(fingerprint);
}

async function take(page,skill,blocks) {
  const total = skill==="listening" ? 35 : 40;
  await page.evaluate(skill=>document.querySelector('[data-open="'+skill+'"]').click(),skill);
  assert.equal(await page.locator("#numbers button").count(), total);
  assert.equal(await page.locator(".feedback,.insight,input:checked").count(),0);
  await page.evaluate(()=>document.querySelector("#q0 input").click());
  await page.reload();
  await page.evaluate(skill=>document.querySelector('[data-open="'+skill+'"]').click(),skill);
  assert.equal(await page.locator("input:checked").count(),1);
  await page.evaluate(blocks=>{
    for (const [idx,b] of blocks.entries()) {
      if (document.querySelector("#material h2").textContent!==b.title) throw Error("Wrong block "+idx);
      for (const q of b.questions) document.querySelector('#q'+q.index+' input[value="'+q.answer+'"]').click();
      document.querySelector("#next").click();
    }
    document.querySelector("#agree").click();
  },blocks);
  await page.waitForSelector("#result");
  assert.equal(await page.locator("#numbers .good").count(), total);
  assert.match(await page.textContent("#result"),new RegExp(total+"/"+total));
  await page.evaluate(({blocks,skill})=>{
    for (const b of blocks) {
      document.querySelector("#n"+b.questions[0].index).click();
      if (document.documentElement.scrollWidth>innerWidth) throw Error("Overflow at "+b.title);
      if (!document.querySelector(".insight").textContent.includes(document.documentElement.dataset.topic)) throw Error("Wrong topic");
      for (const q of b.questions) {
        const field = document.querySelector("#q"+q.index);
        const button = field.querySelector(".feedback.good button");
        if (field.querySelector("input:enabled") || +button.dataset.cue!==q.cue) throw Error("Bad review");
        if (skill==="reading") {
          button.click();
          if(q.cue && !document.querySelector("#p"+q.cue+".focus")) throw Error("Wrong paragraph");
        }
      }
    }
  },{blocks,skill});
  await page.evaluate(()=>{ document.querySelector("#submit").click(); document.querySelector("#agree").click(); });
  await page.waitForSelector("#result",{state:"hidden"});
  assert.equal(await page.locator("input:checked").count(),0);
  await page.evaluate(value=>{
    document.querySelector('#q0 input[value="'+value+'"]').click();
    window.expire();
  },blocks[0].questions[0].answer);
  assert.match(await page.textContent("#result"),/Hết giờ/);
  assert.equal(await page.textContent("#count"),"1/"+total+" đúng");
  await page.evaluate(()=>document.querySelector("#back").click());
}

async function play(context) {
  const queue = [...recordings.values()];
  async function worker() {
    const page = await context.newPage();
    for (let b; (b=queue.shift());) {
      await page.goto(b.url);
      await page.evaluate(index=>{
        document.querySelector('[data-open="listening"]').click();
        document.querySelector("#n"+index).click();
      },b.questions[0].index);
      await page.click("#play");
      await page.waitForFunction(()=>+document.querySelector("#seek").value>0 || document.querySelector("#notice a"),null,{timeout:45000});
      assert.equal(await page.textContent("#notice"),"",b.track);
      const {position,duration} = await page.evaluate(()=>({position:recording.currentTime,duration:recording.duration}));
      assert(position>=b.start && position<b.end && duration>=b.end, b.track+" "+position+" "+duration);
      await page.evaluate(()=>{
        const seek = document.querySelector("#seek");
        seek.value = +seek.max-0.6;
        seek.dispatchEvent(new Event("input"));
      });
      await page.waitForFunction(()=>recording.paused && +document.querySelector("#seek").value===0,null,{timeout:40000});
      console.log("PASS MP3",b.track);
    }
    await page.close();
  }
  await Promise.all([worker(),worker()]);
}

(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    assert.equal(files.length,21);
    const context = await setup(browser);
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror",error=>errors.push(error.message));
    await page.goto(origin+"homework/index.html");
    const homeworkLinks = await page.locator(".catalogue a").evaluateAll(as=>as.map(a=>a.href));
    assert.equal(homeworkLinks.length, files.length);
    for (const [i,name] of files.entries()) {
      const num = String(i+1).padStart(2,"0");
      const url = origin+"homework/unit-"+num+"/index.html";
      assert.equal(homeworkLinks[i],url);
      const lesson = origin+"units/"+name;
      await page.goto(lesson);
      assert.equal(await page.locator('a[href*="homework/"]').evaluate(a=>a.href),url);
      await page.goto(url);
      assert.equal(await page.locator("header a.back").first().evaluate(a=>a.href),lesson);
      assert.equal(await page.locator("html").getAttribute("data-unit"),num);
      assert.equal(await page.locator("#texts li").count(),4);
      assert.equal(await page.locator("header a.back").last().evaluate(a=>a.href),origin+"homework/index.html");
      const sources = await page.locator(".sources a").evaluateAll(as=>as.map(a=>new URL(a.href).host));
      assert.deepEqual([...new Set(sources)].sort(),hosts);
      const sets = await page.evaluate(()=>({listening:LISTENING,reading:READING}));
      for(const [skill,blocks] of Object.entries(sets)) {
        validate(blocks,skill,url);
        if (!audio) {
          await page.setViewportSize({width:i%2===0?320:1280,height:780});
          await take(page,skill,blocks);
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        }
      }
      if (!audio) {
        await page.reload();
        assert.match(await page.textContent("#listeningStatus"),/1\/35/);
        assert.match(await page.textContent("#readingStatus"),/1\/40/);
      }
      assert.deepEqual(errors,[]);
      console.log("PASS Unit",num);
    }
    if(audio) await play(context);
    console.log("PASS 21 units,",recordings.size,"distinct recordings");
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
