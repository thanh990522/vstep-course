"use strict";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const letters = "ABCD";
const tests = {
  listening: { title: "Listening", minutes: 40, blocks: LISTENING },
  reading: { title: "Reading", minutes: 60, blocks: READING }
};
const clock = seconds => [Math.floor(seconds / 60), Math.floor(seconds % 60)]
  .map(v => String(v).padStart(2, "0")).join(":");
const { unit, topic } = document.documentElement.dataset;
const key = skill => "vstep" + unit + "-homework-v2-" + skill;
const answered = state => state.answers.filter(a => a !== null).length;
const score = (state, items) => items.filter(q => state.answers[q.index] === q.answer).length;
const remaining = state => Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
let skill, test, state, disposePlayer = () => {};
const attempts = {};

for (const [id, config] of Object.entries(tests)) {
  config.items = [];
  config.blocks.forEach((block, page) => {
    block.questions.forEach(q => {
      q.index = config.items.length;
      q.page = page;
      config.items.push(q);
    });
  });
  config.parts = [...new Set(config.blocks.map(b => b.part))];
  try {
    const saved = JSON.parse(localStorage.getItem(key(id)));
    if (saved && saved.answers.length === config.items.length && config.blocks[saved.page]
        && Number.isFinite(saved.deadline)) attempts[id] = saved;
  } catch { $("#storage").hidden = false; }
}

function save(id = skill) {
  try { localStorage.setItem(key(id), JSON.stringify(attempts[id])); }
  catch { $("#storage").hidden = false; }
}

function tick() {
  for (const [id, attempt] of Object.entries(attempts)) {
    if (attempt.done || remaining(attempt)) continue;
    attempt.done = true;
    attempt.expired = true;
    save(id);
    if (id === skill) {
      $("#confirm").close();
      render();
    }
  }
  if (!skill) {
    for (const [id, config] of Object.entries(tests)) {
      const attempt = attempts[id];
      if (!attempt) continue;
      $("#" + id + "Status").textContent = attempt.done
        ? "Đã nộp · " + score(attempt, config.items) + "/" + config.items.length + " câu đúng"
        : "Đang làm · Còn " + clock(remaining(attempt));
      $('[data-open="' + id + '"]').textContent = attempt.done ? "Xem kết quả →" : "Làm tiếp →";
    }
  } else if (!state.done) {
    $("#timer").textContent = clock(remaining(state));
    $("#timer").classList.toggle("low", remaining(state) <= 300);
  }
}

function start(id, fresh = false) {
  skill = id;
  test = tests[id];
  if (fresh || !attempts[id]) {
    attempts[id] = {
      deadline: Date.now() + test.minutes * 60000, page: 0,
      answers: Array(test.items.length).fill(null), done: false
    };
    save();
  }
  state = attempts[id];
  $("#home").hidden = true;
  $("#exam").hidden = false;
  $("#exam").className = skill === "listening" ? "listen" : "read";
  $("#skill").textContent = test.title;
  $("#sheet").open = false;
  render();
  tick();
}

function home() {
  disposePlayer();
  skill = null;
  $("#home").hidden = false;
  $("#exam").hidden = true;
  tick();
  window.scrollTo(0, 0);
}

function confirmAction() {
  const reviewing = state.done;
  tick();
  if (!reviewing && state.done) return;
  const missing = test.items.length - answered(state);
  $("#confirmTitle").textContent = state.done ? "Làm lại đề?" : "Nộp bài " + test.title + "?";
  $("#message").textContent = state.done
    ? "Kết quả cũ của đề này sẽ được thay bằng lượt làm mới."
    : missing ? "Bạn còn " + missing + " câu chưa chọn đáp án. Các câu bỏ trống không được tính điểm."
              : "Bạn đã trả lời tất cả các câu. Sau khi nộp, bạn có thể xem đáp án và giải thích.";
  $("#agree").textContent = state.done ? "Làm lại" : "Nộp bài";
  $("#confirm").returnValue = "";
  $("#confirm").showModal();
}

$("#confirm").addEventListener("close", () => {
  if ($("#confirm").returnValue !== "ok") return;
  if (state.done) return start(skill, true);
  state.done = true;
  state.page = 0;
  save();
  $("#sheet").open = false;
  render();
});

function go(page, question) {
  state.page = page;
  save();
  $("#sheet").open = false;
  render();
  if (question !== undefined) $("#q" + question).scrollIntoView({block:"start"});
}

function updateProgress() {
  const total = test.items.length;
  const current = state.done ? score(state, test.items) : answered(state);
  $("#count").textContent = current + "/" + total + (state.done ? " đúng" : " câu");
  $("#progress").style.width = current / total * 100 + "%";
  $("#summary").textContent = state.done ? "· Chọn câu để xem giải thích" : "· Còn " + (total - current) + " câu trống";
  for (const q of test.items) {
    const chosen = state.answers[q.index];
    const b = $("#n" + q.index);
    b.className = state.done ? (chosen === q.answer ? "good" : "bad") : chosen === null ? "" : "filled";
    b.setAttribute("aria-label", "Câu " + (q.index + 1) + (chosen === null ? ", chưa trả lời" : ", đã chọn " + letters[chosen])
      + (state.done ? chosen === q.answer ? ", đúng" : ", sai" : ""));
  }
}

// Keep imported exam text separate from markup.
function escapeText(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function questionHTML(q) {
  const chosen = state.answers[q.index];
  const right = chosen === q.answer;
  const options = q.options.map((text, i) => {
    const mark = state.done ? i === q.answer ? "good" : i === chosen ? "bad" : "" : "";
    return `<label class="${mark}"><input type="radio" name="a${q.index}" data-index="${q.index}" value="${i}"
        ${chosen === i ? "checked" : ""} ${state.done ? "disabled" : ""}>
        <b>${letters[i]}</b><span>${escapeText(text)}</span></label>`;
  }).join("");
  const listening = skill === "listening";
  const cue = listening ? "Listen from " + clock(Math.max(0, q.cue - test.blocks[q.page].start - 2))
    : q.cue ? "Paragraph " + q.cue : "Whole passage";
  return `<fieldset id="q${q.index}">
      <legend><b>${q.index + 1}.</b> ${escapeText(q.question)}</legend>${options}
      ${state.done ? `<div class="feedback ${right ? "good" : "bad"}">
        <strong>${right ? "Correct" : chosen === null ? "Not answered" : "Incorrect"} · Answer ${letters[q.answer]}</strong>
        <p lang="vi">${escapeText(q.explain)}</p><button class="ghost" data-cue="${q.cue}">${cue}</button>
      </div>` : ""}
    </fieldset>`;
}

function render() {
  disposePlayer();
  const block = test.blocks[state.page];
  const listening = skill === "listening";
  $("#timer").hidden = state.done;
  $("#submit").textContent = state.done ? "Làm lại" : "Nộp bài";
  $("#result").hidden = !state.done;
  if (state.done) {
    const breakdown = test.parts.map(part => {
      const items = test.items.filter(q => test.blocks[q.page].part === part);
      return "Part " + part + " · " + score(state, items) + "/" + items.length;
    });
    $("#result").innerHTML = `<strong>${test.title} · ${score(state, test.items)}/${test.items.length}</strong>
      <p>${state.expired ? "Hết giờ, bài đã tự nộp. " : ""}${breakdown.join("　")} · Bỏ trống ${test.items.length - answered(state)} câu</p>`;
  }
  $("#parts").innerHTML = test.parts.map(part =>
    `<button data-page="${test.blocks.findIndex(b => b.part === part)}" ${part === block.part ? 'aria-current="true"' : ''}>Part ${part}</button>`
  ).join("");
  $("#numbers").innerHTML = test.items.map(q =>
    `<button id="n${q.index}" data-question="${q.index}" ${q.page === state.page ? 'aria-current="true"' : ''}>${q.index + 1}</button>`
  ).join("");
  const first = block.questions[0].index + 1;
  const last = block.questions.at(-1).index + 1;
  const range = first === last ? "Question " + first : "Questions " + first + "–" + last;
  const heading = `<div class="label">${test.title} · Part ${block.part} · ${range}</div><h2>${escapeText(block.title)}</h2>`;
  const review = state.done ? `<p class="insight" lang="vi"><strong>${escapeText(topic)}</strong> · ${escapeText(block.focus)}</p>` : "";
  if (listening) {
    const peers = test.blocks.filter(b => b.part === block.part);
    const kind = ["", "Clip", "Conversation", "Talk"][block.part];
    const clips = peers.map((b, i) => {
      const page = test.blocks.indexOf(b);
      return `<button data-page="${page}" class="${page === state.page ? "" : "ghost"}">${kind} ${i + 1}</button>`;
    }).join("");
    $("#material").innerHTML = heading + `<div class="sound">
      <button id="play">▶ Play</button><output id="time"></output>
      <input id="seek" type="range" min="0" value="0" step="0.1" aria-label="Audio position"></div>
      <p id="notice" role="status" lang="vi"></p>
      <p class="note" lang="vi">${publisher(block)} · ${escapeText(block.source)} · Câu gốc ${block.original}</p>
      <div id="clips">${clips}</div>` + review;
    disposePlayer = prepareAudio(block);
  } else {
    const words = block.paragraphs.join(" ").split(/\s+/).length;
    $("#material").innerHTML = heading + `<div class="note">${words} words · Suggested time 15 minutes</div>` + review +
      block.paragraphs.map((p,i) => `<p class="passage" id="p${i+1}"><b>[${i+1}]</b>${escapeText(p)}</p>`).join("");
  }
  $("#material").scrollTop = 0;
  $("#questions").innerHTML = block.questions.map(questionHTML).join("");
  $("#prev").disabled = state.page === 0;
  $("#where").textContent = (listening ? "Đoạn " : "Bài đọc ") + (state.page + 1) + "/" + test.blocks.length;
  const final = state.page === test.blocks.length - 1;
  $("#next").textContent = final ? state.done ? "Hoàn tất" : "Nộp bài" : "Tiếp →";
  updateProgress();
  window.scrollTo(0, 0);
}

$("#exam").addEventListener("change", event => {
  const input = event.target;
  if (!input.matches("input[data-index]")) return;
  tick();
  if (state.done) return;
  state.answers[input.dataset.index] = +input.value;
  save();
  updateProgress();
});
$("#exam").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const {page, question, cue} = button.dataset;
  if (page !== undefined) go(+page);
  if (question !== undefined) go(test.items[+question].page, +question);
  if (cue !== undefined && state.done) {
    if (skill === "listening") {
      $("#seek").value = Math.max(0, cue - test.blocks[state.page].start - 2);
      $("#seek").dispatchEvent(new Event("input"));
      if ($("#play").dataset.playing !== "true") $("#play").click();
      $("#material").scrollIntoView({block:"center"});
    } else {
      $$(".passage").forEach(p => p.classList.remove("focus"));
      const target = +cue ? $("#p" + cue) : $("#material h2");
      if (+cue) target.classList.add("focus");
      target.scrollIntoView({block:"center"});
    }
  }
});
$("#prev").onclick = () => go(state.page - 1);
$("#next").onclick = () => {
  if (state.page < test.blocks.length - 1) go(state.page + 1);
  else if (state.done) home();
  else confirmAction();
};
$("#back").onclick = home;
$("#submit").onclick = confirmAction;
$$("[data-open]").forEach(b => b.onclick = () => start(b.dataset.open));
function publisher(block) {
  return new URL(block.url).hostname === "lamtracnghiem.com" ? "Làm Trắc Nghiệm" : "Đề Thi Trắc Nghiệm";
}

function externalLink(url, title) {
  return `<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(title)}</a>`;
}

function credit(block, last = block) {
  const firstIndex = block.questions[0].index + 1;
  const lastIndex = last.questions.at(-1).index + 1;
  const numbers = block === last ? block.original : block.original + "–" + last.original;
  const origin = publisher(block) + " · " + block.source;
  const extra = block.also ? `<br>Đối chiếu tại ${externalLink("https://lamtracnghiem.com/luyen-thi-vstep/", "Làm Trắc Nghiệm · " + block.also)}` : "";
  const clip = block.track ? " · " + externalLink(block.track + "#t=" + block.start + "," + last.end,
    "Audio " + clock(block.start) + "–" + clock(last.end)) : "";
  return `<li><strong>Câu ${firstIndex === lastIndex ? firstIndex : firstIndex + "–" + lastIndex}</strong> · ${externalLink(block.url, origin)} · Câu gốc ${numbers}${clip}${extra}</li>`;
}

// Only group short clips if both the audio and the original numbering are consecutive.
const credits = [];
for (let i = 0; i < LISTENING.length; i++) {
  const first = LISTENING[i];
  while (first.part === 1 && LISTENING[i + 1]?.part === 1 &&
         LISTENING[i + 1].track === first.track && LISTENING[i + 1].url === first.url &&
         Number(LISTENING[i + 1].original) === Number(LISTENING[i].original) + 1) i++;
  credits.push(credit(first, LISTENING[i]));
}
$("#tracks").innerHTML = credits.join("");
$("#texts").innerHTML = READING.map(b => credit(b)).join("");

// Play a time range without buffering an entire long recording into Web Audio.
function prepareAudio(block) {
  const play = $("#play"), seek = $("#seek"), notice = $("#notice"), time = $("#time");
  const duration = block.end - block.start;
  const audio = new Audio();
  audio.preload = "none";
  seek.max = duration;
  let disposed = false, frame, timeout, attempt = 0;
  function position(value) {
    seek.value = value;
    time.textContent = clock(value) + " / " + clock(duration);
  }
  function stop() {
    attempt++;
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    audio.pause();
    play.textContent = "▶ Play";
    play.dataset.playing = "false";
    notice.textContent = "";
  }
  function check() {
    if (disposed || audio.paused) return;
    if (audio.currentTime >= block.end) {
      stop();
      position(0);
    } else if (!audio.seeking) {
      position(Math.max(0, audio.currentTime - block.start));
    }
  }
  function draw() {
    check();
    if (!audio.paused && !disposed) frame = requestAnimationFrame(draw);
  }
  function unavailable() {
    if (disposed) return;
    stop();
    const link = document.createElement("a");
    link.textContent = "Mở tệp gốc";
    link.href = block.track + "#t=" + block.start + "," + block.end;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    notice.append("Chưa phát được audio. ", link, " (" + clock(block.start) + "–" + clock(block.end) + ").");
    audio.removeAttribute("src");
    audio.load();
  }
  audio.ontimeupdate = check;
  audio.onended = () => { stop(); position(0); };
  audio.onerror = unavailable;
  audio.onwaiting = () => { if (!audio.paused) notice.textContent = "Đang tải audio…"; };
  audio.onplaying = () => {
    clearTimeout(timeout);
    notice.textContent = "";
  };
  position(0);
  seek.oninput = () => {
    position(+seek.value);
    if (!audio.paused) audio.currentTime = block.start + +seek.value;
  };
  play.onclick = async () => {
    if (!audio.paused) return stop();
    const token = ++attempt;
    if (+seek.value >= duration - 0.1) position(0);
    if (!audio.hasAttribute("src")) audio.src = block.track;
    notice.textContent = "Đang tải audio…";
    timeout = setTimeout(unavailable, 30000);
    try {
      audio.currentTime = block.start + +seek.value;
      play.textContent = "Pause";
      play.dataset.playing = "true";
      await audio.play();
      if (!disposed && attempt === token) draw();
    } catch {
      if (attempt === token) unavailable();
    }
  };
  return () => {
    disposed = true;
    stop();
    audio.onerror = audio.onended = audio.onplaying = audio.onwaiting = audio.ontimeupdate = null;
    audio.removeAttribute("src");
    audio.load();
  };
}

setInterval(tick, 1000);
window.addEventListener("pageshow", event => {
  if (event.persisted && skill) render();
  tick();
});
document.addEventListener("visibilitychange", tick);
window.addEventListener("pagehide", () => disposePlayer());
tick();
