import { esc, announce, shuffle, pick, formatTime, words, groupBy } from "./util.js";
import { attemptsFor, missedFor, weakTopics, recordAttempt, clearBank } from "./store.js";
import { feedbackOnWriting, helperEnabled } from "./ai.js";
import { standaloneHtml, packFilename } from "./export.js";
import { download } from "./util.js";

const letters = "ABCDEFGH";
let pack = null;
let session = null;
let timerId = null;
let onLeave = null;

export function openStudy(nextPack, leave) {
  pack = normalise(nextPack);
  onLeave = leave;
  session = { mode: "guide", topic: "All" };
  stopTimer();
  return view();
}

export function studyHtml() {
  if (!pack) return "";
  return `${crumb()}
    <p class="kicker">${esc(pack.exam || "Study")}</p>
    <h1>${esc(pack.title)}</h1>
    <p class="lede">${esc(pack.about || "")}</p>
    ${notices()}
    <div class="tabs" role="tablist">
      ${tab("guide", "Guide")}${tab("cards", "Cards")}${tab("practice", "Practice")}${tab("mock", "Mock")}${tab("progress", "Progress")}
    </div>
    ${panel()}`;
}

function tab(id, label) {
  const on = (session.mode === id) || (id === "mock" && session.mode === "paper") || (id === "practice" && session.mode === "drill");
  return `<button class="tab" type="button" role="tab" data-act="mode" data-mode="${id}" aria-selected="${on ? "true" : "false"}">${label}</button>`;
}

function crumb() {
  return `<p class="crumb"><button type="button" data-act="back">Back</button></p>`;
}

function notices() {
  return (pack.notices || []).map((note) => `<aside class="notice">${esc(note)}</aside>`).join("");
}

function panel() {
  if (session.mode === "guide") return guidePanel();
  if (session.mode === "cards") return cardPanel();
  if (session.mode === "practice" || session.mode === "drill") return session.queue ? questionPanel() : practiceSetup();
  if (session.mode === "mock") return mockSetup();
  if (session.mode === "paper") return session.queue ? questionPanel() : mockSetup();
  if (session.mode === "progress") return progressPanel();
  return "";
}

function guidePanel() {
  const blocks = (pack.guide || [])
    .map(
      (topic) => `<section class="panel"><h2>${esc(topic.topic)}</h2><ul class="points">${(topic.points || [])
        .map((point) => `<li>${esc(point)}</li>`)
        .join("")}</ul></section>`
    )
    .join("");
  return blocks || `<p>No guide notes for this paper.</p>`;
}

function cardPanel() {
  const cards = filteredCards();
  if (!cards.length) return `<p>No cards for this topic.</p>`;
  const index = Math.min(session.cardIndex || 0, cards.length - 1);
  session.cardIndex = index;
  const card = cards[index];
  const show = session.showBack ? card.back : card.front;
  return `<div class="toolbar">
      <label class="small">Topic <select data-act="card-topic">${topicOptions(session.cardTopic || "All")}</select></label>
    </div>
    <article class="flash">
      <p class="small muted">${index + 1} of ${cards.length} · ${esc(card.topic || "")}</p>
      <p class="face">${esc(show)}</p>
      <div class="card-actions">
        <button class="btn primary" type="button" data-act="flip">${session.showBack ? "Show term" : "Show answer"}</button>
        <button class="btn" type="button" data-act="card-prev">Previous</button>
        <button class="btn" type="button" data-act="card-next">Next</button>
      </div>
    </article>
    <p class="small muted">Space flips the card. Arrow keys move through the deck.</p>`;
}

function practiceSetup() {
  const topics = ["All", ...topicNames()];
  return `<section class="panel">
      <h2>Practice</h2>
      <p>You get the explanation as soon as you check an answer. Nothing is timed.</p>
      <label class="small">Topic
        <select id="practice-topic">${topics.map((topic) => `<option ${topic === (session.topic || "All") ? "selected" : ""}>${esc(topic)}</option>`).join("")}</select>
      </label>
      <div class="toolbar" style="margin-top:.8rem">
        <button class="btn primary" type="button" data-act="start-practice" data-n="10">10 questions</button>
        <button class="btn" type="button" data-act="start-practice" data-n="20">20 questions</button>
        <button class="btn" type="button" data-act="start-practice" data-n="all">All in this topic</button>
      </div>
    </section>
    ${promptList()}`;
}

function promptList() {
  const prompts = pack.prompts || [];
  if (!prompts.length) return "";
  return `<section class="panel"><h2>Writing and speaking</h2>
    <p class="small">These are timed prompts with a checklist and an example answer. They are not scored like the multiple choice.</p>
    <div class="choice-list">
      ${prompts
        .map(
          (item, index) => `<button class="choice" type="button" data-act="open-prompt" data-index="${index}">
            <span class="idx">${index + 1}</span>
            <span><strong>${esc(item.skill === "speaking" ? "Speaking" : "Writing")}</strong><small>${esc(item.topic || "")} · ${item.minutes || 20} min</small></span>
            <span class="arrow">Open</span>
          </button>`
        )
        .join("")}
    </div></section>`;
}

function mockSetup() {
  const mock = pack.mock || {};
  const mcq = scorable(pack.questions);
  const ready = mcq.length >= 1 && (mock.count || mcq.length) >= 1;
  const sections = mock.sections || [];
  const sectionCopy = sections.length
    ? `<ul class="points">${sections
        .map((section) => `<li>${esc(section.name)}: ${section.count || "all"} questions, ${section.minutes} minutes${section.prompts ? " (not scored)" : ""}</li>`)
        .join("")}</ul>`
    : "";
  return `<section class="panel">
      <h2>Timed mock</h2>
      <p>${esc(mock.note || pack.formatNote || "A timed practice paper.")}</p>
      ${sectionCopy}
      <p><strong>${mock.count || Math.min(mcq.length, 20)}</strong> scored questions
        ${mock.minutes ? `· <strong>${mock.minutes}</strong> minutes` : ""}
        ${passLabel(mock)}</p>
      ${ready ? `<button class="btn primary" type="button" data-act="start-mock">Start the mock</button>` : `<p>There are not enough scored questions for a paper.</p>`}
    </section>`;
}

function passLabel(mock) {
  if (mock.passCount != null && mock.passOutOf) return `· pass mark ${mock.passCount} out of ${mock.passOutOf}`;
  if (mock.passCount != null) return `· pass mark ${mock.passCount}`;
  if (mock.passPercent != null) return `· practice pass mark ${mock.passPercent}%`;
  return "";
}

function questionPanel() {
  const item = session.queue[session.index];
  if (!item) return resultPanel();
  if (item.kind === "prompt") return promptPanel(item);
  const total = session.queue.length;
  const chosen = session.answers[item.id];
  const revealed = session.revealed[item.id];
  const options = (item.choices || [])
    .map((choice, index) => {
      let cls = "opt";
      if (revealed && index === item.answer) cls += " good";
      else if (revealed && chosen === index && index !== item.answer) cls += " poor";
      else if (chosen === index) cls += " picked";
      return `<button class="${cls}" type="button" data-act="pick" data-index="${index}" ${revealed ? "disabled" : ""}>
        <span class="let">${letters[index] || index + 1}</span><span>${esc(choice)}</span></button>`;
    })
    .join("");
  const why = revealed
    ? `<div class="why" role="status"><strong>${chosen === item.answer ? "Correct." : "Not this one."}</strong> ${esc(item.why || "")}</div>`
    : "";
  return `<div class="toolbar">
      ${session.deadline ? `<span class="timer" id="timer">${formatTime(session.deadline - Date.now())}</span>` : ""}
      <span class="small">${session.sectionName ? `${esc(session.sectionName)} · ` : ""}Question ${session.index + 1} of ${total}</span>
      <button class="mini" type="button" data-act="flag">${session.flags[item.id] ? "Flagged" : "Flag"}</button>
    </div>
    <div class="qnav">${session.queue
      .map((q, index) => {
        const cls = ["dot", index === session.index ? "on" : "", session.answers[q.id] != null || session.writingDone?.[q.id] ? "done" : "", session.flags[q.id] ? "flagged" : ""].filter(Boolean).join(" ");
        return `<button class="${cls}" type="button" data-act="jump" data-index="${index}">${index + 1}</button>`;
      })
      .join("")}</div>
    <article class="q-card">
      <p class="small muted">${esc(item.topic || "")}</p>
      ${item.passage ? `<div class="passage">${esc(item.passage)}</div>` : ""}
      <h2 class="stem">${esc(item.q)}</h2>
      <div class="opts">${options}</div>
      ${item.type === "cloze" ? clozeBox(item, revealed) : ""}
      ${why}
      <div class="q-actions" style="margin-top:.8rem">
        <button class="btn" type="button" data-act="prev">Previous</button>
        ${session.mode === "drill" && !revealed && item.type !== "cloze" ? `<button class="btn primary" type="button" data-act="check">Check</button>` : ""}
        <button class="btn" type="button" data-act="next">${session.index === total - 1 ? "Finish" : "Next"}</button>
      </div>
    </article>`;
}

function clozeBox(item, revealed) {
  const value = session.answers[item.id] || "";
  return `<form data-act="cloze-form">
    <label class="small">Type the missing word
      <input class="search" name="blank" value="${esc(value)}" ${revealed ? "readonly" : ""} autocomplete="off">
    </label>
    ${session.mode === "drill" && !revealed ? `<button class="btn primary" type="submit">Check</button>` : ""}
  </form>`;
}

function promptPanel(item) {
  const text = session.drafts[item.id] || "";
  const done = session.revealed[item.id];
  const count = words(text).length;
  return `<div class="toolbar">
      ${session.deadline ? `<span class="timer" id="timer">${formatTime(session.deadline - Date.now())}</span>` : `<span class="timer">${item.minutes || 20}:00</span>`}
      <span class="small">${esc(item.skill === "speaking" ? "Speaking" : "Writing")} · ${count} words${item.minWords ? ` · aim for ${item.minWords}` : ""}</span>
    </div>
    <article class="q-card">
      <p class="small muted">${esc(item.topic || "")}</p>
      <h2 class="stem">${esc(item.prompt)}</h2>
      ${item.skill === "speaking"
        ? `<p>Speak your answer aloud. Use the timer, then open the checklist and compare it with the example.</p><button class="btn primary" type="button" data-act="start-prompt-timer" data-minutes="${item.minutes || 2}">Start ${item.minutes || 2} minute timer</button>`
        : `<label class="small">Your answer<textarea id="essay" data-id="${esc(item.id)}">${esc(text)}</textarea></label>`}
      <div class="q-actions">
        <button class="btn primary" type="button" data-act="review-prompt">Show checklist and example</button>
        ${helperEnabled() && item.skill !== "speaking" ? `<button class="btn" type="button" data-act="ai-feedback">Get practice feedback</button>` : ""}
      </div>
      ${done ? reviewBlock(item) : ""}
      <div id="ai-box"></div>
      <div class="q-actions">
        <button class="btn" type="button" data-act="prev">Previous</button>
        <button class="btn" type="button" data-act="next">${session.index === session.queue.length - 1 ? "Finish" : "Next"}</button>
      </div>
    </article>`;
}

function reviewBlock(item) {
  return `<div class="why">
      <h3>Checklist</h3>
      <ul class="check">${(item.checklist || []).map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
      <h3>Example answer</h3>
      <div class="passage">${esc(item.model || "")}</div>
      <p class="small muted">The example is original practice, not an official script. ${helperEnabled() ? "" : "The optional helper is off, so there is no automatic feedback."}</p>
    </div>`;
}

function resultPanel() {
  const scored = session.queue.filter((item) => item.kind !== "prompt" && item.scored !== false && item.type !== "cloze");
  const clozes = session.queue.filter((item) => item.type === "cloze");
  let correct = 0;
  const byTopic = {};
  const missedItems = [];
  for (const item of scored) {
    const topic = item.topic || "General";
    byTopic[topic] = byTopic[topic] || { correct: 0, total: 0 };
    byTopic[topic].total += 1;
    if (session.answers[item.id] === item.answer) {
      correct += 1;
      byTopic[topic].correct += 1;
    } else {
      missedItems.push({ id: item.id, topic, q: item.q, choices: item.choices, answer: item.answer, why: item.why, passage: item.passage || "" });
    }
  }
  let clozeCorrect = 0;
  for (const item of clozes) {
    if (sameWord(session.answers[item.id], item.answerText)) clozeCorrect += 1;
  }
  const total = scored.length;
  const mock = pack.mock || {};
  const passed = didPass(correct, total, mock, session.mode);
  if (!session.saved && total) {
    session.saved = true;
    recordAttempt({
      at: new Date().toISOString(),
      bankId: pack.id,
      title: `${pack.exam || ""} ${pack.title}`.trim(),
      mode: session.mode === "paper" ? "mock" : "practice",
      score: correct,
      total,
      passed,
      byTopic,
      missedItems,
    });
  }
  const rows = Object.entries(byTopic)
    .map(([topic, stat]) => {
      const pct = Math.round((stat.correct / stat.total) * 100);
      return `<div class="small">${esc(topic)}</div><div class="bar" aria-hidden="true"><span style="width:${pct}%"></span></div><div class="small">${stat.correct}/${stat.total}</div>`;
    })
    .join("");
  return `<section class="panel">
      <p class="kicker">${session.mode === "paper" ? "Mock result" : "Practice result"}</p>
      <p class="score">${correct}<span class="small"> / ${total || 0}</span></p>
      <p>${total ? (passed ? "That meets the practice pass mark." : "Below the practice pass mark. The topics underneath are the ones to read again.") : "Nothing scored on this run."}</p>
      ${clozes.length ? `<p>${clozeCorrect} of ${clozes.length} typed blanks matched.</p>` : ""}
      <div style="display:grid;grid-template-columns:minmax(8rem,1fr) 1fr auto;gap:.4rem .6rem;align-items:center">${rows}</div>
      <div class="result-actions" style="margin-top:1rem">
        <button class="btn primary" type="button" data-act="review-missed">Review the ones you missed</button>
        <button class="btn" type="button" data-act="mode" data-mode="guide">Back to the guide</button>
      </div>
    </section>
    ${reviewMissed()}`;
}

function reviewMissed() {
  if (!session.showMissed) return "";
  const missed = session.queue.filter((item) => item.choices && item.scored !== false && session.answers[item.id] !== item.answer);
  if (!missed.length) return `<p>You did not miss a scored question.</p>`;
  return missed
    .map(
      (item) => `<article class="panel"><h2 class="stem">${esc(item.q)}</h2>
        <p><strong>${esc(item.choices[item.answer] || "")}</strong></p>
        <p>${esc(item.why || "")}</p></article>`
    )
    .join("");
}

function progressPanel() {
  const attempts = attemptsFor(pack.id);
  const weak = weakTopics(pack.id);
  const missed = missedFor(pack.id);
  const rows = attempts
    .slice(0, 12)
    .map((item) => {
      const when = new Date(item.at);
      const label = Number.isNaN(when.getTime()) ? "" : when.toLocaleString();
      return `<li>${esc(label)} · ${esc(item.mode)} · ${item.score}/${item.total}${item.passed ? " · pass" : ""}</li>`;
    })
    .join("");
  return `<section class="panel">
      <h2>On this device</h2>
      ${attempts.length ? `<ul class="points">${rows}</ul>` : `<p>No saved scores for this paper yet.</p>`}
      ${weak.length ? `<h3>Weak topics</h3><ul class="points">${weak.map((row) => `<li>${esc(row.topic)} · ${row.correct}/${row.total}</li>`).join("")}</ul>
        <button class="btn primary" type="button" data-act="drill-weak">Drill weak topics</button>` : ""}
      ${missed.length ? `<p class="small" style="margin-top:.8rem">${missed.length} missed questions are stored for this paper.</p>` : ""}
      <div class="toolbar" style="margin-top:1rem">
        <button class="btn" type="button" data-act="export">Save as one HTML file</button>
        <button class="btn ghost" type="button" data-act="clear-progress">Clear scores for this paper</button>
      </div>
    </section>`;
}

function topicNames() {
  const names = new Set();
  for (const question of pack.questions || []) names.add(question.topic || "General");
  return [...names];
}

function topicOptions(selected) {
  const names = ["All", ...new Set((pack.cards || []).map((card) => card.topic || "General"))];
  return names.map((name) => `<option ${name === selected ? "selected" : ""}>${esc(name)}</option>`).join("");
}

function filteredCards() {
  const topic = session.cardTopic || "All";
  return (pack.cards || []).filter((card) => topic === "All" || card.topic === topic);
}

function scorable(list) {
  return (list || []).filter((item) => item && item.choices && item.scored !== false && item.type !== "cloze");
}

function didPass(correct, total, mock, mode) {
  if (!total || mode !== "paper") return correct / Math.max(total, 1) >= ((mock.passPercent ?? 50) / 100);
  if (mock.passCount != null && (!mock.passOutOf || total === mock.passOutOf || total === mock.count)) return correct >= mock.passCount;
  if (mock.passPercent != null) return correct / total >= mock.passPercent / 100;
  return correct / total >= 0.5;
}

function sameWord(input, expected) {
  const clean = (value) => String(value || "").trim().toLowerCase().replace(/[^a-z0-9 -]/g, "");
  return clean(input) === clean(expected);
}

function startPractice(rawCount) {
  const select = document.getElementById("practice-topic");
  const topic = select ? select.value : "All";
  let pool = (pack.questions || []).filter((item) => topic === "All" || item.topic === topic);
  if (!pool.length) pool = pack.questions || [];
  const count = rawCount === "all" ? pool.length : Number(rawCount);
  const queue = shuffle(pool).slice(0, count).map(presentQuestion);
  beginQueue(queue, "drill", null);
}

function startMock() {
  const mock = pack.mock || {};
  if (mock.sections?.length) {
    const queue = [];
    for (const section of mock.sections) {
      const slice = questionsForSection(section);
      slice.forEach((item) => {
        item.sectionName = section.name;
      });
      queue.push(...slice);
    }
    const minutes = mock.sections.reduce((sum, section) => sum + (Number(section.minutes) || 0), 0) || mock.minutes || 20;
    beginQueue(queue, "paper", minutes);
    session.sectionPlan = mock.sections;
    return;
  }
  const pool = scorable(pack.questions);
  const count = Math.min(mock.count || pool.length, pool.length);
  beginQueue(pick(pool, count).map(presentQuestion), "paper", mock.minutes || Math.max(10, count));
}

function questionsForSection(section) {
  if (section.prompts) {
    const prompts = (pack.prompts || []).filter((item) => !section.skill || item.skill === section.skill);
    return prompts.slice(0, section.count || prompts.length).map((item) => ({ ...item, kind: "prompt", id: item.id }));
  }
  let pool = scorable(pack.questions);
  if (section.topics?.length) {
    pool = pool.filter((item) => section.topics.includes(item.topic) || section.topics.includes(item.section));
  }
  const count = Math.min(section.count || pool.length, pool.length);
  return pick(pool, count).map(presentQuestion);
}

function presentQuestion(item) {
  if (!item.choices) return { ...item };
  const paired = item.choices.map((choice, index) => ({ choice, index }));
  const mixed = shuffle(paired);
  return {
    ...item,
    choices: mixed.map((entry) => entry.choice),
    answer: mixed.findIndex((entry) => entry.index === item.answer),
  };
}

function beginQueue(queue, mode, minutes) {
  session = {
    ...session,
    mode,
    queue,
    index: 0,
    answers: {},
    flags: {},
    revealed: {},
    drafts: {},
    writingDone: {},
    showMissed: false,
    saved: false,
    deadline: minutes ? Date.now() + minutes * 60 * 1000 : null,
  };
  if (minutes) startTimer();
  else stopTimer();
  window.onbeforeunload = mode === "paper" ? () => "A timed paper is still open." : null;
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    const node = document.getElementById("timer");
    if (!node || !session?.deadline) return;
    const left = session.deadline - Date.now();
    node.textContent = formatTime(left);
    node.classList.toggle("warn", left < 5 * 60 * 1000 && left >= 60 * 1000);
    node.classList.toggle("late", left < 60 * 1000);
    if (left <= 0) {
      stopTimer();
      finish();
      paint();
    }
  }, 250);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function finish() {
  session.queueDone = true;
  session.index = session.queue.length;
  window.onbeforeunload = null;
  stopTimer();
  announce("Paper finished.");
}

function current() {
  return session?.queue?.[session.index];
}

function paint() {
  const root = document.getElementById("app");
  root.innerHTML = studyHtml();
  const focus = root.querySelector("h1, h2, .stem");
  if (focus) focus.setAttribute("tabindex", "-1");
}

function view() {
  paint();
  return true;
}

export function handleStudyClick(event) {
  const act = event.target.closest("[data-act]");
  if (!act || !pack) return false;
  const action = act.dataset.act;
  if (action === "back") {
    stopTimer();
    window.onbeforeunload = null;
    onLeave?.();
    return true;
  }
  if (action === "mode") {
    stopTimer();
    session = { mode: act.dataset.mode, topic: "All", cardIndex: 0, showBack: false, cardTopic: "All" };
    paint();
    return true;
  }
  if (action === "flip") {
    session.showBack = !session.showBack;
    paint();
    return true;
  }
  if (action === "card-next" || action === "card-prev") {
    const cards = filteredCards();
    const delta = action === "card-next" ? 1 : -1;
    session.cardIndex = Math.min(cards.length - 1, Math.max(0, (session.cardIndex || 0) + delta));
    session.showBack = false;
    paint();
    return true;
  }
  if (action === "start-practice") {
    startPractice(act.dataset.n);
    paint();
    return true;
  }
  if (action === "start-mock") {
    startMock();
    paint();
    return true;
  }
  if (action === "open-prompt") {
    const item = pack.prompts[Number(act.dataset.index)];
    beginQueue([{ ...item, kind: "prompt" }], "drill", null);
    paint();
    return true;
  }
  if (action === "pick") {
    const item = current();
    if (!item || session.revealed[item.id]) return true;
    session.answers[item.id] = Number(act.dataset.index);
    if (session.mode === "paper") paint();
    return true;
  }
  if (action === "check") {
    const item = current();
    if (item) session.revealed[item.id] = true;
    paint();
    return true;
  }
  if (action === "jump") {
    rememberDraft();
    session.index = Number(act.dataset.index);
    paint();
    return true;
  }
  if (action === "prev" || action === "next") {
    rememberDraft();
    if (action === "next" && session.index >= session.queue.length - 1) finish();
    else session.index = Math.max(0, session.index + (action === "next" ? 1 : -1));
    paint();
    return true;
  }
  if (action === "flag") {
    const item = current();
    if (item) session.flags[item.id] = !session.flags[item.id];
    paint();
    return true;
  }
  if (action === "review-missed") {
    session.showMissed = true;
    paint();
    return true;
  }
  if (action === "review-prompt") {
    const item = current();
    if (item) {
      rememberDraft();
      session.revealed[item.id] = true;
      session.writingDone[item.id] = true;
    }
    paint();
    return true;
  }
  if (action === "start-prompt-timer") {
    session.deadline = Date.now() + Number(act.dataset.minutes || 2) * 60 * 1000;
    startTimer();
    paint();
    return true;
  }
  if (action === "ai-feedback") {
    rememberDraft();
    const item = current();
    const box = document.getElementById("ai-box");
    if (box) box.textContent = "Reading your answer…";
    feedbackOnWriting(session.drafts[item.id] || "", item).then((result) => {
      const target = document.getElementById("ai-box");
      if (!target) return;
      if (!result) {
        target.textContent = "Feedback is not available. Use the checklist and the example.";
        return;
      }
      target.innerHTML = `<div class="why"><p>${esc(result.note)}</p><p><strong>Working:</strong> ${result.strengths.map(esc).join(" ")}</p><p><strong>To change:</strong> ${result.improvements.map(esc).join(" ")}</p></div>`;
    });
    return true;
  }
  if (action === "export") {
    download(packFilename(pack), standaloneHtml(pack));
    announce("Study file downloaded.");
    return true;
  }
  if (action === "clear-progress") {
    if (confirm("Clear saved scores for this paper on this device?")) {
      clearBank(pack.id);
      paint();
    }
    return true;
  }
  if (action === "drill-weak") {
    const weak = new Set(weakTopics(pack.id).map((row) => row.topic));
    const pool = (pack.questions || []).filter((item) => weak.has(item.topic));
    beginQueue(shuffle(pool.length ? pool : pack.questions || []).slice(0, 15).map(presentQuestion), "drill", null);
    paint();
    return true;
  }
  return false;
}

export function handleStudyChange(event) {
  if (event.target?.dataset?.act === "card-topic") {
    session.cardTopic = event.target.value;
    session.cardIndex = 0;
    session.showBack = false;
    paint();
  }
}

export function handleStudyInput(event) {
  if (event.target?.id === "essay") {
    const item = current();
    if (item) session.drafts[item.id] = event.target.value;
    const count = document.querySelector(".toolbar .small");
    if (count && item) {
      const n = words(event.target.value).length;
      count.textContent = `${item.skill === "speaking" ? "Speaking" : "Writing"} · ${n} words${item.minWords ? ` · aim for ${item.minWords}` : ""}`;
    }
  }
}

export function handleStudySubmit(event) {
  const form = event.target.closest?.("[data-act='cloze-form']");
  if (!form) return false;
  event.preventDefault();
  const item = current();
  if (!item) return true;
  const value = new FormData(form).get("blank");
  session.answers[item.id] = value;
  session.revealed[item.id] = true;
  const correct = sameWord(value, item.answerText);
  item.why = `${correct ? "Correct." : `The missing word is ${item.answerText}.`} ${item.why || ""}`;
  item.choices = item.choices || [item.answerText];
  item.answer = 0;
  if (!correct) item.choices = [String(value || "—"), item.answerText];
  else item.choices = [item.answerText];
  item.answer = correct ? 0 : 1;
  paint();
  return true;
}

function rememberDraft() {
  const essay = document.getElementById("essay");
  const item = current();
  if (essay && item) session.drafts[item.id] = essay.value;
}

export function handleStudyKey(event) {
  if (!session || session.mode !== "cards") return;
  if (event.target.matches("input, textarea, select")) return;
  if (event.code === "Space") {
    event.preventDefault();
    session.showBack = !session.showBack;
    paint();
  }
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    const cards = filteredCards();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    session.cardIndex = Math.min(cards.length - 1, Math.max(0, (session.cardIndex || 0) + delta));
    session.showBack = false;
    paint();
  }
}

function normalise(raw) {
  const pack = { ...raw };
  pack.questions = (pack.questions || []).map((item, index) => ({ ...item, id: item.id || `q-${index + 1}` }));
  pack.cards = pack.cards || [];
  pack.prompts = (pack.prompts || []).map((item, index) => ({ ...item, id: item.id || `p-${index + 1}` }));
  pack.guide = pack.guide || [];
  pack.notices = pack.notices || [];
  if (!pack.guide.length && pack.questions.length) {
    const grouped = groupBy(pack.questions.filter((item) => item.why), (item) => item.topic);
    pack.guide = [...grouped.entries()].slice(0, 12).map(([topic, items]) => ({
      topic,
      points: [...new Set(items.map((item) => item.why))].slice(0, 4),
    }));
  }
  if (!pack.cards.length) {
    pack.cards = pack.questions.filter((item) => item.choices).slice(0, 24).map((item, index) => ({
      id: `c-${index + 1}`,
      topic: item.topic,
      front: item.q,
      back: `${item.choices[item.answer]}. ${item.why || ""}`,
    }));
  }
  return pack;
}

export function stopStudy() {
  stopTimer();
  window.onbeforeunload = null;
}
