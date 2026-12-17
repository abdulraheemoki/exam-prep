import { esc, el, announce } from "./util.js";
import { extractFiles } from "./extract.js";
import { buildFromDocument, readableEnough } from "./generate.js";
import { draftFromNotes } from "./ai.js";
import { plainText } from "./generate.js";
import { supplyFromCatalog } from "./formats.js";
import {
  openStudy,
  studyHtml,
  handleStudyClick,
  handleStudyChange,
  handleStudyInput,
  handleStudySubmit,
  handleStudyKey,
  stopStudy,
} from "./study.js";

const state = {
  catalog: null,
  view: "home",
  category: null,
  country: null,
  exam: null,
  subject: null,
  query: "",
  files: [],
  customName: "",
  busy: "",
  error: "",
};

const letters = "ABCDEF";

async function boot() {
  document.getElementById("home-btn").addEventListener("click", () => {
    stopStudy();
    resetTo("home");
  });
  const themeBtn = document.getElementById("theme-btn");
  const syncThemeButton = () => {
    const theme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = theme === "dark" ? "light" : "dark";
    themeBtn.textContent = theme === "dark" ? "Light theme" : "Dark theme";
    themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
  };
  syncThemeButton();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("quire.theme", next);
    } catch {
      /* the choice still applies for this visit */
    }
    syncThemeButton();
  });
  const app = document.getElementById("app");
  app.addEventListener("click", onClick);
  app.addEventListener("input", onInput);
  app.addEventListener("change", handleStudyChange);
  app.addEventListener("submit", handleStudySubmit);
  document.addEventListener("keydown", handleStudyKey);
  try {
    const response = await fetch("./data/catalog.json");
    if (!response.ok) throw new Error("missing catalog");
    state.catalog = await response.json();
  } catch {
    el(`<h1>Quire cannot find the exam list</h1><p>The file <code>data/catalog.json</code> did not load. If you just cloned the site, run <code>node tools/build.mjs</code>.</p>`);
    return;
  }
  render();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function resetTo(view) {
  state.view = view;
  state.query = "";
  state.error = "";
  state.busy = "";
  if (view === "home") {
    state.category = null;
    state.country = null;
    state.exam = null;
    state.subject = null;
    state.files = [];
    state.customName = "";
  }
  render();
}

function render() {
  if (state.view === "study") {
    el(studyHtml());
    return;
  }
  const views = {
    home: homeView,
    country: countryView,
    exam: examView,
    subject: subjectView,
    source: sourceView,
    other: otherView,
  };
  el((views[state.view] || homeView)());
  const box = document.querySelector("[data-focus]");
  if (box) box.focus();
}

function homeView() {
  const cats = state.catalog.categories;
  return `<p class="kicker">Free · no account</p>
    <h1>A study tool for the paper in front of you.</h1>
    <p class="lede">Choose the exam, then revise from a built-in bank or from files already on this computer. Summaries, cards, a practice quiz and a timed mock. Scores stay in this browser.</p>
    <div class="choice-list">
      ${cats
        .map(
          (cat, index) => `<button class="choice" type="button" data-act="category" data-id="${esc(cat.id)}">
            <span class="idx">${index + 1}</span>
            <span><strong>${esc(cat.name)}</strong><small>${esc(cat.blurb)}</small></span>
            <span class="arrow" aria-hidden="true">→</span>
          </button>`
        )
        .join("")}
    </div>`;
}

function countryView() {
  const q = state.query.trim().toLowerCase();
  const countries = state.catalog.countries.filter((country) => {
    if (!q) return true;
    const blob = `${country.name} ${country.region || ""} ${(country.also || []).join(" ")}`.toLowerCase();
    return blob.includes(q);
  });
  return `${back("home")}
    <p class="kicker">Step 2 · Country</p>
    <h1>Where is the exam?</h1>
    <label class="sr" for="country-q">Search countries</label>
    <input class="search" id="country-q" data-focus data-query="1" type="search" placeholder="Search by country" value="${esc(state.query)}">
    <div class="choice-list">
      ${countries
        .map(
          (country) => `<button class="choice" type="button" data-act="country" data-code="${esc(country.code)}">
            <span class="idx">${esc(country.code)}</span>
            <span><strong>${esc(country.name)}</strong><small>${esc(country.region || "")}</small></span>
            <span class="arrow" aria-hidden="true">→</span>
          </button>`
        )
        .join("")}
    </div>
    ${countries.length ? "" : `<p>No country matches that search.</p>`}`;
}

function examView() {
  const exams = examsFor(state.country.code, state.category.id);
  const q = state.query.trim().toLowerCase();
  const shown = exams.filter((exam) => !q || `${exam.name} ${exam.note || ""}`.toLowerCase().includes(q));
  return `${back("country")}
    <p class="kicker">${esc(state.country.name)} · ${esc(state.category.name)}</p>
    <h1>Which exam?</h1>
    ${exams.length > 8 ? `<label class="sr" for="exam-q">Search exams</label><input class="search" id="exam-q" data-focus data-query="1" type="search" placeholder="Search exams" value="${esc(state.query)}">` : ""}
    <div class="choice-list">
      ${shown
        .map(
          (exam, index) => `<button class="choice" type="button" data-act="exam" data-id="${esc(exam.id)}">
            <span class="idx">${index + 1}</span>
            <span><strong>${esc(exam.name)}</strong><small>${esc(exam.note || "")}</small></span>
            <span class="arrow" aria-hidden="true">→</span>
          </button>`
        )
        .join("")}
    </div>`;
}

function subjectView() {
  const subjects = state.exam.subjects || [];
  const q = state.query.trim().toLowerCase();
  const groups = new Map();
  for (const subject of subjects) {
    if (q && !subject.name.toLowerCase().includes(q)) continue;
    const group = subject.group || "Subjects";
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(subject);
  }
  let html = `${back("exam")}
    <p class="kicker">${esc(state.exam.name)}</p>
    <h1>Which subject?</h1>
    <p class="small muted">${esc(state.exam.note || "")}</p>`;
  if (subjects.length > 8) {
    html += `<label class="sr" for="subject-q">Search subjects</label><input class="search" id="subject-q" data-focus data-query="1" type="search" placeholder="Search subjects" value="${esc(state.query)}">`;
  }
  for (const [group, list] of groups) {
    html += `<h2 class="group-label">${esc(group)}</h2><div class="choice-list">`;
    html += list
      .map(
        (subject) => `<button class="choice" type="button" data-act="subject" data-id="${esc(subject.id)}">
          <span class="idx">${subject.bank ? "Bank" : "File"}</span>
          <span><strong>${esc(subject.name)}</strong><small>${subject.count ? esc(supplyFromCatalog(subject).label) : "Bring your own notes"}</small></span>
          <span class="arrow" aria-hidden="true">→</span>
        </button>`
      )
      .join("");
    html += `</div>`;
  }
  return html;
}

function sourceView() {
  const subject = state.subject;
  const hasBank = Boolean(subject?.bank);
  return `${back(state.exam?.subjects?.length ? "subject" : "exam")}
    <p class="kicker">${esc(pathLabel())}</p>
    <h1>How should Quire build this?</h1>
    <div class="choice-list">
      <button class="choice" type="button" data-act="pick-upload">
        <span class="idx">A</span>
        <span><strong>Upload my materials</strong><small>PDF, PowerPoint, Word or text. Several files are fine. Read on this computer.</small></span>
        <span class="arrow" aria-hidden="true">→</span>
      </button>
      ${
        hasBank
          ? `<button class="choice" type="button" data-act="use-bank">
              <span class="idx">B</span>
              <span><strong>Use the built-in question bank</strong><small>${subject.count ? esc(supplyFromCatalog(subject).label) : "Original questions"}. No files needed.</small></span>
              <span class="arrow" aria-hidden="true">→</span>
            </button>`
          : ""
      }
    </div>
    ${uploadBox()}`;
}

function otherView() {
  return `${back("country")}
    <p class="kicker">${esc(state.country.name)} · Something else</p>
    <h1>What are you preparing for?</h1>
    <p class="lede">This path is for a course that is not in the list. Name it, then add your notes. Quire builds the study tool in this browser.</p>
    <label class="small">Name of the paper or course
      <input class="search" id="custom-name" data-focus type="text" value="${esc(state.customName)}">
    </label>
    ${uploadBox(true)}`;
}

function uploadBox(force) {
  if (state.view !== "source" && state.view !== "other" && !force) return "";
  if (state.view === "source" && !state.showUpload && !force) return "";
  const files = state.files
    .map(
      (file, index) => `<li><span>${esc(file.name)}</span><button class="mini ghost" type="button" data-act="remove-file" data-index="${index}">Remove</button></li>`
    )
    .join("");
  return `<section class="drop" id="drop">
      <h2>Your files</h2>
      <p class="small">PDF, PPTX, DOCX or TXT. Past questions you are allowed to use can sit in the same batch. Scanned pages with no text will not work.</p>
      <label class="btn" for="file-input">Choose files</label>
      <input id="file-input" class="sr" type="file" multiple accept=".pdf,.pptx,.docx,.txt,.md,.text,application/pdf">
      <ul class="file-list">${files}</ul>
      ${state.error ? `<p class="error">${esc(state.error)}</p>` : ""}
      ${state.busy ? `<p>${esc(state.busy)}</p>` : ""}
      <button class="btn primary" type="button" data-act="build-upload" ${state.files.length ? "" : "disabled"}>Build the study tool</button>
    </section>`;
}

function back(target) {
  return `<p class="crumb"><button type="button" data-act="goto" data-view="${target}">Back</button></p>`;
}

function pathLabel() {
  return [state.country?.name, state.exam?.name, state.subject?.name || state.customName].filter(Boolean).join(" · ");
}

function examsFor(code, category) {
  const local = state.catalog.local?.[code]?.[category] || [];
  if (category === "education") {
    const degrees = (state.catalog.shared?.degrees || []).map((exam) => ({ ...exam, id: `${code}-${exam.id}` }));
    return [...local, ...degrees];
  }
  const shared = state.catalog.shared?.[category] || [];
  const extra = state.catalog.local?.[code]?.[`${category}Extra`] || [];
  return [...extra, ...shared, ...local];
}

function onClick(event) {
  if (state.view === "study" && handleStudyClick(event)) return;
  const act = event.target.closest("[data-act]");
  if (!act) return;
  const action = act.dataset.act;
  if (action === "goto") {
    state.view = act.dataset.view;
    state.query = "";
    state.showUpload = false;
    render();
    return;
  }
  if (action === "category") {
    state.category = state.catalog.categories.find((item) => item.id === act.dataset.id);
    state.view = "country";
    state.query = "";
    render();
    return;
  }
  if (action === "country") {
    state.country = state.catalog.countries.find((item) => item.code === act.dataset.code);
    state.query = "";
    state.view = state.category.id === "other" ? "other" : "exam";
    render();
    return;
  }
  if (action === "exam") {
    const exams = examsFor(state.country.code, state.category.id);
    state.exam = exams.find((item) => item.id === act.dataset.id);
    state.query = "";
    if (state.exam.subjects?.length) state.view = "subject";
    else {
      state.subject = {
        id: state.exam.id,
        name: state.exam.name,
        bank: state.exam.bank,
        count: state.exam.count,
        mock: state.exam.mock,
      };
      state.view = "source";
      state.showUpload = false;
    }
    render();
    return;
  }
  if (action === "subject") {
    state.subject = (state.exam.subjects || []).find((item) => item.id === act.dataset.id);
    state.showUpload = !state.subject.bank;
    state.view = "source";
    render();
    return;
  }
  if (action === "pick-upload") {
    state.showUpload = true;
    render();
    bindDrop();
    return;
  }
  if (action === "use-bank") {
    loadBank();
    return;
  }
  if (action === "remove-file") {
    state.files.splice(Number(act.dataset.index), 1);
    render();
    bindDrop();
    return;
  }
  if (action === "build-upload") {
    buildUpload();
  }
}

function onInput(event) {
  handleStudyInput(event);
  if (event.target?.dataset?.query) {
    state.query = event.target.value;
    const start = event.target.selectionStart;
    render();
    const box = document.querySelector("[data-query]");
    if (box) {
      box.focus();
      box.setSelectionRange(start, start);
    }
  }
  if (event.target?.id === "custom-name") state.customName = event.target.value;
  if (event.target?.id === "file-input") {
    addFiles(event.target.files);
    event.target.value = "";
  }
}

function bindDrop() {
  const drop = document.getElementById("drop");
  const input = document.getElementById("file-input");
  if (!drop || drop.dataset.bound) return;
  drop.dataset.bound = "yes";
  drop.addEventListener("dragover", (event) => {
    event.preventDefault();
  });
  drop.addEventListener("drop", (event) => {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  });
  if (input && state.view === "other") {
    /* listener is delegated via change on app for the input */
  }
}

function addFiles(list) {
  for (const file of list || []) state.files.push(file);
  state.error = "";
  render();
  bindDrop();
}

async function loadBank() {
  const bank = state.subject?.bank || state.exam?.bank;
  if (!bank) return;
  state.busy = "Opening the bank…";
  announce("Opening the question bank");
  try {
    const response = await fetch(`./data/banks/${bank}.json`);
    if (!response.ok) throw new Error("missing");
    const pack = await response.json();
    pack.exam = pack.exam || pathLabel();
    state.view = "study";
    openStudy(pack, () => {
      state.view = state.exam?.subjects?.length ? "subject" : "source";
      render();
    });
    render();
  } catch {
    state.error = "That question bank did not load.";
    state.view = "source";
    render();
  }
}

async function buildUpload() {
  if (!state.files.length) return;
  state.error = "";
  state.busy = "Reading your files…";
  render();
  bindDrop();
  const extracted = await extractFiles(state.files, (message) => {
    state.busy = message;
    const node = document.querySelector(".drop p:last-of-type");
    announce(message);
    const busy = document.getElementById("drop");
    if (busy) {
      let line = busy.querySelector("[data-busy]");
      if (!line) {
        line = document.createElement("p");
        line.dataset.busy = "yes";
        busy.appendChild(line);
      }
      line.textContent = message;
    }
  });
  if (!extracted.files.length) {
    state.busy = "";
    state.error = extracted.errors[0] || "None of those files had readable text.";
    render();
    bindDrop();
    return;
  }
  const doc = { files: extracted.files };
  if (!readableEnough(doc)) {
    state.busy = "";
    state.error = "There is not enough text to build a study tool. Try a longer set of notes.";
    render();
    bindDrop();
    return;
  }
  const local = buildFromDocument(doc, {
    title: state.subject?.name || state.customName || state.exam?.name || "Your notes",
    exam: pathLabel(),
    about: "Built from your files in this browser.",
  });
  if (extracted.errors.length) local.notices.push(extracted.errors.join(" "));
  state.busy = "Checking the optional helper…";
  const ai = await draftFromNotes(plainText(doc), {
    exam: state.exam?.name || state.customName || "",
    subject: state.subject?.name || "",
    country: state.country?.name || "",
  });
  if (ai) {
    if (ai.summaries?.length) local.guide = ai.summaries;
    if (ai.flashcards?.length) local.cards = ai.flashcards;
    if (ai.questions?.length) {
      const detected = local.questions.filter((item) => item.topic === "From your file");
      local.questions = [...detected, ...ai.questions];
    }
    local.notices = [
      "Drafted with the optional helper from text extracted on this device. The helper is not given the file itself, and Quire does not keep the text.",
    ];
    local.source = "helper";
  }
  state.busy = "";
  state.view = "study";
  openStudy(local, () => {
    state.view = state.category?.id === "other" ? "other" : "source";
    state.showUpload = true;
    render();
    bindDrop();
  });
  render();
}

document.getElementById("app").addEventListener("change", (event) => {
  if (event.target?.id === "file-input") addFiles(event.target.files);
});

boot();
