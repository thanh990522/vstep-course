// Run the standalone pages in Chromium. Only the device's speech service is simulated.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const files = fs.readdirSync(path.join(root, "units")).filter(f => f.endsWith(".html")).sort()
  .map(f => "units/" + f);
const read = file => fs.readFileSync(path.join(root, file), "utf8");

// A word from a different unit's Set 3 is still outside the Speaking word bank.
function speakingCheck(units) {
  const normalize = s => s.toLowerCase().replace(/[^a-z]+/g, " ").trim();
  const terms = units.flatMap(unit => unit.vocab[2].words).map(normalize);
  const set3 = new RegExp("\\b(?:" + [...new Set(terms)].join("|") + ")(?:s|es)?\\b");
  return (text, source) => {
    const match = normalize(text).match(set3);
    assert(!match, source + " contains Set 3 vocabulary: " + match?.[0]);
  };
}

// Compare the parts of the template that carry no teaching material.
function sharedParts(html, number) {
  const common = html.replaceAll("vstep" + number + "-", "vstepXX-");
  return [
    ["<style>", "</style>"],
    ['id="p-vocab"', "</section>"],
    ['id="p-listen"', "</section>"],
    ['id="p-test"', "</section>"],
    ["<script>", "/* ================= VOCABULARY"],
    ['$("#setTabs").innerHTML', "const GM="],
    ["const G=mcq", "const CONJ="],
    ["const normForm=", "const LS="],
    ["/* ================= LISTENING", '$("#sp1a").innerHTML'],
    ['seg("#spTabs"', 'outline($("#w1Outline"'],
    ["function exam(", 'exam($("#exam1"'],
    ['seg("#rpTabs"', "const TEST="],
    ["const NV=", "</script>"],
  ].map(([start, end]) => {
    const a = common.indexOf(start);
    const b = common.indexOf(end, a + start.length);
    assert(a >= 0 && b > a, "Missing template block " + start);
    return [start, common.slice(a, b)];
  });
}

// This function runs inside the lesson, using the same controls as students.
function exerciseLesson({ number, forms, unit }) {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const check = (condition, message) => {
    if (!condition) throw new Error(document.title + " / " + message);
  };
  const click = selector => $(selector).click();
  const next = id => {
    click("#nextBtn");
    check(!$("#p-" + id).hidden, "Next to " + id);
  };
  const ids = all("[id]").map(el => el.id);
  check(new Set(ids).size === ids.length, "duplicate id");
  check($(".badge").textContent === "Unit " + Number(number), "unit number");
  check($("h1").textContent === unit.en && $(".vi-t").textContent === unit.vi, "syllabus titles");
  check(all(".tab").length === 7 && !$("#p-vocab").hidden, "initial tab");
  check(all("#setTabs button").length === 3 && all(".word").length === 24 && !$(".vi svg:empty"), "vocabulary");

  for (const button of all("#setTabs button")) {
    button.click();
    const set = "#set" + button.dataset.s;
    const words = all(set + " .word");
    check(!$(set).hidden && words.length, set);
    const expected = unit.vocab[button.dataset.s].words;
    check(words.length === expected.length && words.every((el, i) => el.textContent === expected[i]),
      set + " syllabus vocabulary");
    click("#vCards");
    const cards = all(set + " .card");
    cards.forEach(card => card.click());
    check(all(set + " .flip").length === words.length, set + " flashcards");
    click("#vList");
    for (const left of all(set + " .pi.en")) {
      left.click();
      click(set + ' .pi[data-side="R"][data-i="' + left.dataset.i + '"]');
    }
    check(all(set + " .pi.done").length === words.length * 2, set + " matching");
    click(set + " [data-a=show]");
    click(set + " [data-a=chk]");
    check(all(set + " input.ok").length === words.length, set + " gap fill");
  }

  // Exercise unanswered, incorrect and correct submissions for every question.
  function quiz(list, submit, reset, score, size) {
    const questions = all(list + " .mcq");
    check(questions.length === size, list + " question count");
    click(submit);
    check($(score).textContent.replace(/^Score /, "").startsWith("0 / " + size), score + " blank");
    const key = questions.map(q => q.querySelector(".right").dataset.l);
    click(reset);
    check(!$(list + " input:disabled") && !$(list + " .right"), list + " reset");
    questions.forEach((q, i) => q.querySelector("input[type=radio]:not([value=" + key[i] + "])").click());
    click(submit);
    check(all(list + " .wrong").length === size && all(list + " .fb.bad").length === size, list + " incorrect");
    click(reset);
    questions.forEach((q, i) => q.querySelector("input[value=" + key[i] + "]").click());
    click(submit);
    check($(score).textContent.includes(size + " / " + size), score);
    check(all(list + " .fb.ok").length === size, list + " feedback");
    return key.join("");
  }

  next("grammar");
  check($("#p-grammar > .box > #gMcq") && $("#p-grammar > .box > #gConj"), "practice layout");
  const grammar = quiz("#gMcq", "#gMcqSubmit", "#gMcqReset", "#gMcqScore", 10);
  check(forms.length === 10 && all("#gConj input").length === 10, "grammar gap count");
  click("#gConjShow");
  click("#gConjCheck");
  check(all("#gConj .ok").length === forms.length, "grammar answers");
  for (let j = 0; j < Math.max(...forms.map(f => f.length)); j++) {
    forms.forEach((options, i) => { $("#cj" + i).value = options[j] ?? options[0]; });
    click("#gConjCheck");
    check(!$("#gConj .no"), "rejected answer " + $("#gConj .no")?.value);
  }

  next("listen");
  let listening = "";
  for (const [i, count] of [[1, 8], [2, 12], [3, 15]]) {
    click('#lsTabs [data-p="' + i + '"]');
    const players = all("#ls-" + i + " .player");
    check(players.length === (i === 1 ? 8 : 3), "recordings " + i);
    for (const player of players) {
      const play = player.querySelector(".pbtn");
      const seek = player.querySelector(".pseek");
      play.click();
      check(window.utterance?.text && play.classList.contains("on"), "play");
      seek.value = seek.max;
      seek.dispatchEvent(new Event("change", { bubbles: true }));
      window.utterance.onend();
      check(!play.classList.contains("on") && +seek.value === 0, "end of recording");
    }
    listening += quiz("#lsq" + i, "#lsS" + i, "#lsR" + i, "#lsSc" + i, count);
    check(!$("#lsTr" + i).hidden, "transcript " + i);
  }
  click("#ls-3 .pbtn");
  next("speak");
  check(!window.utterance && !$(".pbtn.on"), "playback after Next");
  for (const [i, count] of [[1, 6], [2, 1], [3, 4]]) {
    click('#spTabs [data-p="' + i + '"]');
    const cards = all("#sp-" + i + " .sq");
    check(cards.length === count, "speaking " + i);
    for (const card of cards) {
      for (const stage of [2, 3, 4, 1]) {
        card.querySelector("[data-next]").click();
        check(+card.dataset.stage === stage && card.querySelector(".s3").hidden === (stage !== 3),
          card.id + " stage " + stage);
      }
    }
  }

  next("reading");
  let reading = "";
  for (const [i, id] of ["#ra", "#rb", "#rc", "#rd"].entries()) {
    click('#rpTabs [data-r="' + (i + 1) + '"]');
    const paragraphs = all(id + "P .para").map(p => p.textContent.replace(/^\[\d+\]/, "").trim());
    const count = paragraphs.join(" ").split(/\s+/).length;
    // The teacher's original passages in Units 1–5 run up to 515 words.
    check(count >= 400 && count <= (unit.n <= 5 ? 515 : 500), id + " passage length " + count);
    reading += quiz(id + "L", id + "Sb", id + "Rs", id + "S", 10);
    for (const link of all(id + "L .evid")) check($(id + "para" + link.dataset.para), "paragraph link");
  }

  next("write");
  for (const i of [1, 3, 2, 4]) {
    click('#wTabs [data-w="' + i + '"]');
    const id = "#w" + i;
    check(!$("#w-" + i).hidden && $(id + "Outline .ol"), "outline " + i);
    click('[data-toggle="w' + i + 'Model"]');
    const minimum = i % 2 ? 120 : 250;
    check($(id + "Model .letter").innerText.trim().split(/\s+/).length >= minimum, "sample " + i);
    const field = $(id + "Txt");
    check(!field.value && !$(id + "k1").checked, "draft leaked into " + id);
    field.value = (number + "-" + i + " ").repeat(minimum);
    field.dispatchEvent(new Event("input"));
    check($(id + "Count").textContent.startsWith(minimum + " words"), "word count " + i);
    click(id + "k1");
  }

  next("test");
  check(localStorage.getItem("vstep" + number + "-tab") === "test", "course resume key");
  const advanced = new Set(all("#set2 .word").map(el => el.textContent.trim().toLowerCase()));
  for (const question of all("#testList .mcq").slice(0, 25)) {
    for (const option of question.querySelectorAll(".opt span:last-child")) {
      check(!advanced.has(option.textContent.trim().toLowerCase()), "Set 3 in " + question.id);
    }
  }
  const test = quiz("#testList", "#testSubmit", "#testReset", "#testScore", 50);
  check($("#testScore").textContent.includes("Vocabulary 25 / 25 · Grammar 25 / 25"), "test breakdown");
  check($("#nextBtn").hidden, "last tab");
  return { grammar, listening, reading, test };
}

async function run(browser) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const origin = "http://localhost/";
  const paths = new Set([...files, "index.html", "syllabus.html", "data/lessons.js", "data/syllabus.js"]);
  await page.route("**/*", route => {
    const url = route.request().url();
    const file = url.slice(origin.length);
    if (url.startsWith(origin) && paths.has(file)) return route.fulfill({ path: path.join(root, file) });
    return route.abort();
  });
  await page.addInitScript(() => {
    window.SpeechSynthesisUtterance ??= class { constructor(text) { this.text = text; } };
    Object.defineProperty(window, "speechSynthesis", { value: {
      getVoices: () => [],
      speak(utterance) { window.utterance = utterance; },
      cancel() { window.utterance = null; },
    } });
  });
  for (const file of ["index.html", "syllabus.html"]) {
    await page.goto(origin + file);
    const links = await page.locator('a[href^="units/"]').evaluateAll(as => as.map(a => a.getAttribute("href")));
    assert.deepEqual(links.sort(), files, file);
    const shortcuts = await page.locator(".foot").evaluateAll(feet => feet.map(foot => {
      const link = foot.querySelector("a.homework");
      return [foot.querySelector('a[href^="units/"]')?.getAttribute("href"),
        link?.getAttribute("href"), link?.innerText.trim()];
    }));
    assert.deepEqual(shortcuts, files.map(lesson => {
      const num = lesson.match(/unit-(\d+)-/)[1];
      return [lesson, "homework/unit-" + num + "/index.html", "Homework"];
    }), file + " homework links must match the lesson on each card");
  }

  const units = await page.evaluate(() => window.SYLLABUS.units.map(unit => ({
    ...unit, file: window.LESSONS[unit.n],
  })));
  assert.deepEqual(units.map(unit => unit.file).sort(), files, "one lesson per syllabus unit");
  const checkSpeaking = speakingCheck(units);
  const reference = sharedParts(read("units/unit-13-travel.html"), "13");
  const keys = new Set();
  for (const unit of units) {
    const file = unit.file;
    const number = file.match(/unit-(\d+)-/)[1];
    assert.equal(Number(number), unit.n, file + " syllabus number");
    const html = read(file);
    const parts = sharedParts(html, number);
    for (const [i, [name, block]] of parts.entries()) {
      assert(block === reference[i][1], file + " differs from Unit 13 at " + name);
    }
    const forms = JSON.parse(html.split("const CONJ=")[1].split(";\n")[0]).map(row => row[3]);
    await page.goto(origin + file);
    const sections = await page.evaluate(exerciseLesson, { number, forms, unit });
    // Include the hidden hints, sample answers, choices and mind maps in all three parts.
    const prompts = await page.locator("#p-speak").evaluate(el => {
      const items = el.querySelectorAll(".wordbank .chip, .moves span, .model, .options3 > div, .mind > div");
      return [...items].map(item => item.textContent).join("\n");
    });
    checkSpeaking(prompts, file);
    for (const [section, key] of Object.entries(sections)) {
      assert(!keys.has(section + key), file + " duplicate " + section + " key");
      keys.add(section + key);
      assert(!/(.)\1{3}/.test(key), file + " answer streak in " + section);
      // Test vocabulary and grammar each have 25 independently balanced questions.
      const groups = section === "test" ? [key.slice(0, 25), key.slice(25)] : [key];
      for (const group of groups) {
        const counts = [..."ABCD"].map(letter => [...group].filter(k => k === letter).length);
        assert(Math.max(...counts) - Math.min(...counts) <= 1, file + " answer distribution in " + section);
      }
    }
    await page.reload();
    assert(await page.locator("#p-test").isVisible(), file + " saved tab");
    for (const i of [1, 2, 3, 4]) {
      assert((await page.inputValue("#w" + i + "Txt")).startsWith(number + "-" + i + " "), file + " draft");
      assert(await page.isChecked("#w" + i + "k1"), file + " checklist");
    }
    await page.setViewportSize({ width: 320, height: 640 });
    const fits = await page.evaluate(() => {
      for (const tab of document.querySelectorAll(".tab")) {
        tab.click();
        if (document.documentElement.scrollWidth > innerWidth) return false;
        for (const bar of document.querySelectorAll(".pbar")) {
          if (bar.scrollWidth > bar.clientWidth) return false;
        }
      }
      return true;
    });
    assert(fits, file + " mobile layout");
    await page.setViewportSize({ width: 1280, height: 800 });
    assert.deepEqual(errors, [], file);
    console.log("PASS", file);
  }
  const practice = "practice/speaking/questions.js";
  await page.goto("about:blank");
  await page.addScriptTag({ path: path.join(root, practice) });
  const questions = await page.evaluate(() => QUESTIONS);
  for (const q of questions) {
    const hints = [
      ...q.wordbank.map(w => w.term), ...q.structure, q.b1, ...q.keywords,
      ...(q.diagramIdeas || []), ...(q.furtherQuestionModels || []).map(item => item.model),
    ];
    checkSpeaking(hints.join("\n"), practice + " " + q.id);
  }
  console.log("PASS", practice, questions.length, "questions");
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await run(browser);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
