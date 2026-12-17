import { esc, announce, shuffle, pick, formatTime, words, groupBy } from "./util.js";
import { attemptsFor, missedFor, weakTopics, recordAttempt, clearBank, arrangeUnseen, markSeen, seenFor } from "./store.js";
import { familyFor, freshQuestions } from "./generators.js";
import { expandPool } from "./variants.js";
import { theoryQuestions, castTheory } from "./theory.js";
import { examStyle, supplySummary } from "./formats.js";
import { markPart, partScore } from "./marking.js";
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
    <p class="lede">${esc(pack.about || "")} ${esc(pack.supply?.label || "")}.</p>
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
      <p>You get the explanation as soon as you check an answer. Nothing is timed. Questions you have already seen on this device are kept back until the others have been used.</p>
      <p class="small muted">${esc(pack.supply?.label || "")}. A fresh sitting shuffles the order and the options.</p>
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
  const style = pack.style || examStyle(pack);
  const papers = style.papers || [];
  const prompts = pack.prompts || [];
  const ready = papers.length > 0 || prompts.length > 0 || scorable(pack.questions).length > 0;
  const sectionCopy = papers.length
    ? `<ul class="points">${papers
        .map((paper) => `<li>${esc(paper.name)}: ${paper.count} ${paper.kind === "written" ? "written questions" : "questions"}, ${paper.minutes} minutes${paper.passCount != null ? `, pass mark ${paper.passCount}${paper.passOutOf ? ` out of ${paper.passOutOf}` : ""}` : ""}</li>`)
        .join("")}</ul>`
    : "";
  const minutes = papers.reduce((sum, paper) => sum + (Number(paper.minutes) || 0), 0);
  return `<section class="panel">
      <h2>Timed mock</h2>
      <p>${esc(style.formatNote || pack.formatNote || "A timed practice paper.")}</p>
      ${sectionCopy}
      ${minutes ? `<p><strong>${minutes}</strong> minutes for the whole mock. Each attempt uses questions you have not seen yet, then the ones you saw longest ago. Options are shuffled.</p>` : ""}
      ${style.mode === "prompt" ? `<p>Use the timer, speak your answer, then open the checklist. Nothing is sent off this computer.</p>` : ""}
      ${ready ? `<button class="btn primary" type="button" data-act="start-mock">Start the mock</button>` : `<p>There are not enough questions for a paper.</p>`}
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
  if (item.type === "written") return writtenPanel(item);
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
      <span class="small">${item.sectionName ? `${esc(item.sectionName)} · ` : ""}Question ${session.index + 1} of ${total}</span>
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

function writtenPanel(item) {
  const total = session.queue.length;
  const revealed = Boolean(session.revealed[item.id]);
  const parts = item.parts || [];
  const blocks = parts
    .map((part, partIndex) => {
      const value = draftText(item, partIndex);
      const mark = markPart(value, part);
      const guide = revealed ? markingGuide(item, part, partIndex, mark, session.index) : "";
      return `<section class="part">
        <h3>${esc(part.label || `Part ${partIndex + 1}`)} <span class="small muted">${part.marks || mark.max} marks</span></h3>
        <p>${esc(part.prompt || "")}</p>
        <label class="small">Your answer
          <textarea data-part="${partIndex}" data-q="${session.index}">${esc(value)}</textarea>
        </label>
        ${guide}
      </section>`;
    })
    .join("");
  return `<div class="toolbar">
      ${session.deadline ? `<span class="timer" id="timer">${formatTime(session.deadline - Date.now())}</span>` : ""}
      <span class="small">${item.sectionName ? `${esc(item.sectionName)} · ` : ""}Question ${session.index + 1} of ${total}</span>
      <button class="mini" type="button" data-act="flag">${session.flags[item.id] ? "Flagged" : "Flag"}</button>
    </div>
    <div class="qnav">${navDots()}</div>
    <article class="q-card">
      <p class="small muted">${esc(item.topic || "Written")}</p>
      <h2 class="stem">${esc(item.q || "")}</h2>
      ${blocks}
      <div class="q-actions">
        <button class="btn" type="button" data-act="prev">Previous</button>
        ${session.mode === "drill" && !revealed ? `<button class="btn primary" type="button" data-act="check">Mark this answer</button>` : ""}
        <button class="btn" type="button" data-act="next">${session.index === total - 1 ? "Finish" : "Next"}</button>
      </div>
    </article>`;
}

function navDots() {
  return session.queue
    .map((q, index) => {
      const cls = ["dot", index === session.index ? "on" : "", session.answers[q.id] != null || hasDraft(q) || session.writingDone?.[q.id] ? "done" : "", session.flags[q.id] ? "flagged" : ""].filter(Boolean).join(" ");
      return `<button class="${cls}" type="button" data-act="jump" data-index="${index}">${index + 1}</button>`;
    })
    .join("");
}

function hasDraft(item) {
  const draft = session.drafts?.[item.id];
  if (!draft) return false;
  if (typeof draft === "string") return draft.trim().length > 0;
  return Object.values(draft).some((value) => String(value || "").trim());
}

function draftText(item, partIndex) {
  const draft = session.drafts?.[item.id];
  if (!draft) return "";
  if (typeof draft === "string") return partIndex === 0 ? draft : "";
  return draft[partIndex] || draft[String(partIndex)] || "";
}

function markingGuide(item, part, partIndex, mark, qIndex) {
  const ticks = session.ticks?.[item.id]?.[partIndex] || {};
  const rows = mark.points
    .map((point) => {
      const ticked = Object.prototype.hasOwnProperty.call(ticks, point.index) ? ticks[point.index] : point.auto;
      return `<li><label><input type="checkbox" data-tick="1" data-q="${qIndex}" data-part="${partIndex}" data-point="${point.index}" ${ticked ? "checked" : ""}> ${esc(point.text)} <span class="small muted">(${point.marks})</span>${point.auto ? " · looks covered" : ""}</label></li>`;
    })
    .join("");
  const earned = partScore(mark, ticks);
  return `<div class="why">
      <p><strong>Suggested ${earned} / ${mark.max}.</strong> Highlighted points are a keyword match. Tick the points you actually made.</p>
      <ul class="check">${rows}</ul>
      <h3>Model answer</h3>
      <div class="passage">${esc(part.model || "")}</div>
    </div>`;
}

function writtenMark(item) {
  let earned = 0;
  let max = 0;
  (item.parts || []).forEach((part, partIndex) => {
    const mark = markPart(draftText(item, partIndex), part);
    const ticks = session.ticks?.[item.id]?.[partIndex] || {};
    earned += partScore(mark, ticks);
    max += mark.max;
  });
  return { earned, max };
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

function writtenReviews() {
  return session.queue
    .map((item, index) => {
      if (item.type !== "written") return "";
      const parts = (item.parts || [])
        .map((part, partIndex) => {
          const mark = markPart(draftText(item, partIndex), part);
          return `<h3>${esc(part.label || "Answer")} · ${part.marks || mark.max} marks</h3>${markingGuide(item, part, partIndex, mark, index)}`;
        })
        .join("");
      return `<article class="panel"><p class="small muted">${esc(item.sectionName || "Written")}</p><h2 class="stem">${esc(item.q || "")}</h2>${parts}</article>`;
    })
    .join("");
}

function resultPanel() {
  const scored = session.queue.filter((item) => item.kind !== "prompt" && item.type !== "written" && item.scored !== false && item.type !== "cloze" && item.choices);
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
  let writtenEarned = 0;
  let writtenMax = 0;
  for (const item of session.queue) {
    if (item.type !== "written") continue;
    const mark = writtenMark(item);
    writtenEarned += mark.earned;
    writtenMax += mark.max;
    const topic = item.topic || "Written";
    byTopic[topic] = byTopic[topic] || { correct: 0, total: 0 };
    byTopic[topic].correct += mark.earned;
    byTopic[topic].total += mark.max;
  }
  const total = scored.length + writtenMax;
  const score = correct + writtenEarned;
  const passPaper = (session.papers || []).find((paper) => paper.passCount != null);
  const passed = writtenMax
    ? total > 0 && score / total >= 0.5
    : passPaper && scored.length === (passPaper.passOutOf || passPaper.count)
      ? score >= passPaper.passCount
      : didPass(score, total, pack.mock || {}, session.mode);
  if (total) {
    if (!session.stamp) session.stamp = new Date().toISOString();
    recordAttempt({
      stamp: session.stamp,
      at: session.stamp,
      bankId: pack.id,
      title: `${pack.exam || ""} ${pack.title}`.trim(),
      mode: session.mode === "paper" ? "mock" : "practice",
      score,
      total,
      passed,
      byTopic,
      missedItems,
    });
  }
  const rows = Object.entries(byTopic)
    .map(([topic, stat]) => {
      const pct = Math.round((stat.correct / Math.max(stat.total, 1)) * 100);
      return `<div class="small">${esc(topic)}</div><div class="bar" aria-hidden="true"><span style="width:${pct}%"></span></div><div class="small">${stat.correct}/${stat.total}</div>`;
    })
    .join("");
  const blurb = !total
    ? "Nothing scored on this run."
    : writtenMax
      ? "Suggested score from the points your answer appears to cover. Tick a point if you made it, including where the keyword match missed it. Untick one that was only a lucky word."
      : passed
        ? "That meets the practice pass mark."
        : "Below the practice pass mark. The topics underneath are the ones to read again.";
  return `<section class="panel">
      <p class="kicker">${session.mode === "paper" ? "Mock result" : "Practice result"}</p>
      <p class="score">${score}<span class="small"> / ${total || 0}${writtenMax ? " marks" : ""}</span></p>
      <p>${blurb}</p>
      ${writtenMax && !writtenEarned ? `<p class="small">No key points matched yet. Read the model, then tick what you did cover.</p>` : ""}
      ${clozes.length ? `<p>${clozeCorrect} of ${clozes.length} typed blanks matched.</p>` : ""}
      <div style="display:grid;grid-template-columns:minmax(8rem,1fr) 1fr auto;gap:.4rem .6rem;align-items:center">${rows}</div>
      <div class="result-actions" style="margin-top:1rem">
        ${scored.length ? `<button class="btn primary" type="button" data-act="review-missed">Review the ones you missed</button>` : ""}
        <button class="btn" type="button" data-act="mode" data-mode="guide">Back to the guide</button>
      </div>
    </section>
    ${writtenReviews()}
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
        <button class="btn ghost" type="button" data-act="clear-progress">Reset my progress</button>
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
  let pool = (pack.questions || []).filter((item) => item.choices && (topic === "All" || item.topic === topic));
  if (!pool.length) pool = (pack.questions || []).filter((item) => item.choices);
  const expanded = arrangeUnseen(pack.id, shuffle(expandPool(pool)));
  const count = rawCount === "all" ? Math.min(40, expanded.length || 10) : Number(rawCount);
  const family = familyFor(pack);
  let queue;
  if (family) {
    const fresh = freshQuestions(family, Math.max(1, Math.ceil(count / 2)), Object.keys(seenIds()));
    const worded = expanded.filter((item) => !fresh.some((other) => other.q === item.q)).slice(0, Math.max(0, count - fresh.length));
    queue = shuffle([...worded, ...fresh]).slice(0, count).map(presentQuestion);
  } else {
    queue = expanded.slice(0, count).map(presentQuestion);
  }
  if (!queue.length && (pack.prompts || []).length) {
    beginQueue(pack.prompts.slice(0, 1).map((item) => ({ ...item, kind: "prompt" })), "drill", null);
    return;
  }
  markSeen(pack.id, queue.map((item) => item.variantOf || item.id));
  beginQueue(queue, "drill", null);
}

function seenIds() {
  return seenFor(pack?.id);
}

function startMock() {
  const style = pack.style || examStyle(pack);
  if (style.mode === "prompt") {
    const prompts = (pack.prompts || []).map((item) => ({ ...item, kind: "prompt" }));
    beginQueue(prompts.length ? prompts : [], "paper", prompts[0]?.minutes || 15);
    return;
  }
  const papers = style.papers || [];
  const queue = [];
  for (const paper of papers) {
    const slice = paper.kind === "written" ? writtenFor(paper) : mcqFor(paper);
    slice.forEach((item) => {
      item.sectionName = paper.name;
    });
    queue.push(...slice);
  }
  const minutes = papers.reduce((sum, paper) => sum + (Number(paper.minutes) || 0), 0) || pack.mock?.minutes || 20;
  markSeen(pack.id, queue.map((item) => item.variantOf || item.id));
  beginQueue(queue, "paper", minutes);
  session.papers = papers;
}

function mcqFor(paper) {
  const pool = arrangeUnseen(pack.id, shuffle(expandPool(scorable(pack.questions))));
  const family = familyFor(pack);
  const count = paper.count || pool.length || 10;
  if (!family) return pool.slice(0, Math.min(count, pool.length || count)).map(presentQuestion);
  const freshCount = Math.min(count, Math.max(4, Math.ceil(count * 0.5)));
  const fresh = freshQuestions(family, freshCount, Object.keys(seenIds()));
  const worded = pool.slice(0, Math.max(0, count - fresh.length));
  return shuffle([...worded, ...fresh]).slice(0, count).map(presentQuestion);
}

function writtenFor(paper) {
  const prompts = (pack.prompts || []).filter((item) => item.skill !== "speaking");
  if (prompts.length && /write|gre-aw|essay/.test(String(pack.id || "").toLowerCase())) {
    return arrangeUnseen(pack.id, prompts).slice(0, paper.count || prompts.length).map(promptAsWritten);
  }
  const base = arrangeUnseen(pack.id, theoryQuestions(pack));
  const count = paper.count || Math.min(4, base.length);
  const salt = (Date.now() % 997) + 1;
  const out = [];
  for (let i = 0; i < count; i += 1) {
    const item = base[i % Math.max(base.length, 1)];
    if (!item) break;
    out.push(castTheory(item, salt + i * 3));
  }
  return out;
}

function promptAsWritten(item) {
  const points = (item.checklist || []).map((line) => ({
    text: line,
    marks: 1,
    keys: (String(line).toLowerCase().match(/[a-z]{4,}/g) || []).slice(0, 4),
  }));
  return {
    type: "written",
    kind: "written",
    id: item.id,
    variantOf: item.id,
    topic: item.topic || "Writing",
    q: item.prompt,
    scored: true,
    parts: [
      {
        label: "",
        prompt: `Write your answer here.${item.minWords ? ` Aim for at least ${item.minWords} words.` : ""}`,
        marks: points.length || 5,
        model: item.model || "",
        points: points.length ? points : [{ text: "Addresses the task", marks: 5, keys: ["because", "however"] }],
      },
    ],
  };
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
    ticks: {},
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
  rememberDraft();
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
  if (session) rememberDraft();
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
    rememberDraft();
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
    if (confirm("Reset saved scores and the questions already seen for this paper on this device?")) {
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
  if (event.target?.dataset?.tick && session) {
    const item = session.queue[Number(event.target.dataset.q)];
    if (!item) return;
    const part = Number(event.target.dataset.part);
    const point = Number(event.target.dataset.point);
    session.ticks[item.id] = session.ticks[item.id] || {};
    session.ticks[item.id][part] = session.ticks[item.id][part] || {};
    session.ticks[item.id][part][point] = event.target.checked;
    paint();
    return;
  }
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
  if (!session) return;
  document.querySelectorAll("textarea[data-part]").forEach((node) => {
    const item = session.queue?.[Number(node.dataset.q)];
    if (!item) return;
    if (typeof session.drafts[item.id] !== "object" || session.drafts[item.id] == null) session.drafts[item.id] = {};
    session.drafts[item.id][node.dataset.part] = node.value;
  });
  const essay = document.getElementById("essay");
  const item = current();
  if (essay && item && item.type !== "written") session.drafts[item.id] = essay.value;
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
  pack.style = examStyle(pack);
  pack.supply = supplySummary(pack);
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
