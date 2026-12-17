import { writeFile, mkdir, readFile, readdir, unlink } from "node:fs/promises";
import { numericMaths, numericScience } from "./numeric.mjs";
import { CATEGORIES, COUNTRIES, civicsQuestions, drivingQuestions } from "./world.mjs";

const root = new URL("../", import.meta.url);

function salvageQuestions(source) {
  const start = source.indexOf("[");
  if (start < 0) return [];
  const body = source.slice(start);
  const end = body.lastIndexOf("},");
  if (end < 0) return [];
  try {
    return Function(`"use strict"; return ${body.slice(0, end + 1)}];`)();
  } catch {
    return [];
  }
}

async function loadPool(name) {
  try {
    const mod = await import(`./pools/${name}.mjs`);
    return mod.questions || [];
  } catch (error) {
    try {
      const source = await readFile(new URL(`./pools/${name}.mjs`, import.meta.url), "utf8");
      const salvaged = salvageQuestions(source);
      if (salvaged.length) {
        console.warn(`Pool ${name} salvaged ${salvaged.length} complete questions`);
        return salvaged;
      }
    } catch {
      /* missing file */
    }
    console.warn(`Pool ${name} not ready: ${error.message.split("\n")[0]}`);
    return [];
  }
}

const index = new Map();
function add(question) {
  const tags = question.tags?.length ? question.tags : ["untagged"];
  for (const tag of tags) {
    if (!index.has(tag)) index.set(tag, []);
    index.get(tag).push(question);
  }
}

for (const name of ["school", "higher", "nigeria", "extra", "gap", "admissions", "life", "driving"]) {
  for (const question of await loadPool(name)) add(question);
}

function ensure(tag, sources, count = 16) {
  const have = index.get(tag) || [];
  if (have.length >= count) return;
  const more = gather(sources, count - have.length, tag.length);
  for (const question of more) {
    add({ ...question, tags: [tag] });
  }
}
ensure("act-math", ["gcse-maths", "upper-maths"]);
ensure("gre-quant", ["gcse-maths", "alevel-maths"]);
ensure("gmat-quant", ["gcse-maths", "upper-maths"]);
ensure("dat-qr", ["gcse-maths"]);
ensure("act-science", ["gcse-bio", "gcse-chem", "gcse-phys"]);
ensure("bmat-sci", ["gcse-bio", "gcse-chem", "gcse-phys", "alevel-bio"]);
ensure("gre-bio", ["alevel-bio", "gcse-bio"]);
ensure("gre-chem", ["alevel-chem", "gcse-chem"]);
ensure("gre-phys", ["alevel-phys", "gcse-phys"]);
ensure("dat-ns", ["gcse-bio", "gcse-chem"]);
ensure("mcat-bb", ["alevel-bio", "bsc-biochem", "gcse-bio"]);
ensure("mcat-ps", ["alevel-psych", "bsc-psychology"]);
ensure("ielts-ac-read", ["gcse-english", "upper-english"]);
ensure("ielts-gt-read", ["gcse-english"]);
ensure("act-reading", ["gcse-english"]);
ensure("act-english", ["gcse-english"]);
ensure("gre-verbal", ["gcse-english"]);
ensure("gmat-verbal", ["gcse-english"]);
ensure("gmat-di", ["gcse-maths"]);
ensure("toefl-read", ["gcse-english"]);
ensure("pte-read", ["gcse-english"]);
ensure("cam-b2", ["gcse-english"]);
ensure("cam-c1", ["gcse-english", "alevel-psych"]);
ensure("duolingo-eng", ["gcse-english"]);
ensure("toefl-listen", ["ielts-listen"]);
ensure("pte-listen", ["ielts-listen"]);
ensure("lsat-rc", ["gcse-english"]);
ensure("dat-rc", ["gcse-english"]);
ensure("mcat-cars", ["gcse-english"]);
ensure("lsat-lr", ["ucat-vr"]);
ensure("bmat-ts", ["ucat-vr"]);
ensure("ucat-dm", ["ucat-vr"]);
ensure("ucat-qr", ["gcse-maths"]);
ensure("ucat-sjt", ["ucat-vr"]);
for (const question of numericMaths("gcse-maths", 16, 3)) add(question);
for (const question of numericMaths("upper-maths", 12, 40)) add(question);
for (const question of numericMaths("waec-maths", 16, 80)) add(question);
for (const question of numericMaths("jamb-maths", 16, 120)) add(question);
for (const question of numericMaths("alevel-maths", 10, 160)) add(question);
for (const question of numericScience("gcse-phys", 8, 11)) add(question);
for (const question of numericScience("waec-phys", 8, 21)) add(question);
for (const question of numericScience("upper-phys", 8, 31)) add(question);

const ORIGINAL = "Original practice written for this syllabus. Not a past paper and not from the official question bank.";
const gaps = [];
const written = [];
const emitted = new Map();

function dedupe(list) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const key = (item.q || item.prompt?.prompt || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function gather(tags, count, offset = 0) {
  let pool = [];
  for (const tag of tags) pool = pool.concat(index.get(tag) || []);
  pool = dedupe(pool);
  if (!pool.length || count <= 0) return [];
  if (pool.length <= count) {
    return offset ? pool.slice().reverse() : pool.slice();
  }
  const out = [];
  for (let i = 0; i < count; i += 1) out.push(pool[(offset + i) % pool.length]);
  return out;
}

function arrange(question, seed) {
  if (!question.choices) return { ...question };
  const choices = question.choices.slice();
  let answer = question.answer || 0;
  let state = seed >>> 0;
  for (let i = choices.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [choices[i], choices[j]] = [choices[j], choices[i]];
    if (answer === i) answer = j;
    else if (answer === j) answer = i;
  }
  return { ...question, choices, answer };
}

function splitItems(raw, bankId) {
  const questions = [];
  const prompts = [];
  raw.forEach((item, index) => {
    const prompt = item.prompt && typeof item.prompt === "object" ? item.prompt : null;
    if (prompt) {
      prompts.push({
        id: `${bankId}-p${index + 1}`,
        topic: item.topic || prompt.skill || "Task",
        skill: prompt.skill || "writing",
        prompt: prompt.prompt || item.q,
        minutes: prompt.minutes || 20,
        minWords: prompt.minWords || 0,
        checklist: prompt.checklist || [],
        model: prompt.model || "",
        section: item.section,
      });
      return;
    }
    const next = arrange(item, index + bankId.length * 17);
    questions.push({
      id: `${bankId}-${index + 1}`,
      topic: next.topic || "General",
      q: next.q,
      choices: next.choices,
      answer: next.answer,
      why: next.why,
      passage: next.passage || undefined,
      type: next.type,
      answerText: next.answerText,
      scored: next.scored !== false,
      section: next.section,
    });
  });
  return { questions, prompts };
}

function guideFrom(questions) {
  const map = new Map();
  for (const question of questions) {
    if (!question.why) continue;
    const topic = question.topic || "General";
    if (!map.has(topic)) map.set(topic, []);
    const list = map.get(topic);
    if (list.length < 4 && !list.includes(question.why)) list.push(question.why);
  }
  return [...map.entries()].map(([topic, points]) => ({ topic, points }));
}

function cardsFrom(questions) {
  return questions
    .filter((question) => question.choices && question.why)
    .slice(0, 16)
    .map((question, index) => ({
      id: `card-${index + 1}`,
      topic: question.topic,
      front: question.q,
      back: `${question.choices[question.answer]}. ${question.why}`,
    }));
}

function emit(id, spec) {
  if (emitted.has(id)) return emitted.get(id);
  const min = spec.min ?? 16;
  const want = Math.max(spec.count || 0, min);
  const raw = spec.questions || gather(spec.tags || [], want, spec.offset || 0);
  const { questions, prompts } = splitItems(raw, id);
  const scored = questions.filter((question) => question.choices && question.scored !== false);
  if (scored.length < min && prompts.length < 1) {
    gaps.push({ id, have: scored.length, need: min, tags: spec.tags || [] });
    return null;
  }
  const mock = { ...(spec.mock || {}) };
  if (!mock.sections) {
    mock.count = Math.min(mock.count || Math.min(20, scored.length), scored.length);
    mock.minutes = mock.minutes || Math.max(12, Math.round(mock.count * 1.15));
    if (mock.passCount != null && mock.passOutOf && mock.count !== mock.passOutOf) {
      delete mock.passCount;
      delete mock.passOutOf;
    }
  }
  const pack = {
    id,
    title: spec.title,
    exam: spec.exam,
    about: spec.about,
    formatNote: spec.formatNote || spec.about,
    notices: [ORIGINAL, ...(spec.notices || [])],
    guide: guideFrom(questions),
    cards: cardsFrom(questions),
    questions,
    prompts,
    mock,
  };
  written.push(pack);
  const subject = {
    id: spec.subjectId || id,
    name: spec.title,
    group: spec.group || "Subjects",
    bank: id,
    count: scored.length + prompts.length,
    mock,
  };
  emitted.set(id, subject);
  return subject;
}

const practice = (count, minutes, note) => ({
  count,
  minutes,
  passPercent: 50,
  note,
});

const schoolNote = "A short timed practice. The real paper may include written answers this site does not mark.";
const deepSchool = practice(25, 40, schoolNote);
const standard = practice(16, 22, schoolNote);

function S(subjectId, title, tags, count, group, mock = standard, extra = {}) {
  return { subjectId, title, tags, count, group, mock, ...extra };
}

const gcseCore = [
  S("maths", "Mathematics", ["gcse-maths"], 42, "Core", practice(25, 45, "GCSE Maths papers also ask for written working. This mock is original multiple choice.")),
  S("english", "English Language", ["gcse-english"], 42, "Core", practice(20, 40, "Real GCSE English papers use longer tasks. These are original reading and language items.")),
  S("biology", "Biology", ["gcse-bio"], 42, "Sciences"),
  S("chemistry", "Chemistry", ["gcse-chem"], 42, "Sciences"),
  S("physics", "Physics", ["gcse-phys"], 42, "Sciences"),
  S("combined", "Combined Science", ["gcse-combined"], 20, "Sciences"),
  S("further-maths", "Further Mathematics", ["gcse-further"], 18, "Mathematics"),
  S("computer", "Computer Science", ["gcse-cs"], 18, "Sciences"),
  S("geography", "Geography", ["gcse-geo"], 18, "Humanities"),
];

const alevelCore = [
  S("biology", "Biology", ["alevel-bio"], 22, "Sciences", practice(20, 40, "A-level papers include long written answers. This is original multiple choice at that depth.")),
  S("chemistry", "Chemistry", ["alevel-chem"], 22, "Sciences"),
  S("physics", "Physics", ["alevel-phys"], 22, "Sciences"),
  S("maths", "Mathematics", ["alevel-maths"], 24, "Mathematics"),
  S("further-maths", "Further Mathematics", ["alevel-further"], 18, "Mathematics"),
  S("computer", "Computer Science", ["alevel-cs"], 18, "Sciences"),
  S("geography", "Geography", ["alevel-geo"], 18, "Humanities"),
  S("psychology", "Psychology", ["alevel-psych"], 18, "Humanities"),
];

const wassce = [
  S("english", "English Language", ["waec-eng"], 40, "Core", practice(40, 50, "Objective practice in the WASSCE shape. The real English paper also has written sections.")),
  S("maths", "Mathematics", ["waec-maths"], 40, "Core", practice(40, 60, "Objective practice. WASSCE Mathematics also has a theory paper.")),
  S("biology", "Biology", ["waec-bio"], 40, "Sciences"),
  S("chemistry", "Chemistry", ["waec-chem"], 40, "Sciences"),
  S("physics", "Physics", ["waec-phys"], 40, "Sciences"),
  S("economics", "Economics", ["waec-econ"], 40, "Social sciences"),
  S("government", "Government", ["waec-gov"], 40, "Social sciences"),
  S("agriculture", "Agricultural Science", ["waec-agri"], 20, "Sciences"),
  S("further-maths", "Further Mathematics", ["waec-fmaths"], 18, "Mathematics"),
  S("computer", "Computer Studies", ["waec-cs"], 18, "Sciences"),
  S("geography", "Geography", ["waec-geo"], 20, "Sciences"),
  S("health", "Health Science", ["waec-health", "upper-health"], 16, "Sciences"),
  S("technical-drawing", "Technical Drawing", ["waec-td"], 16, "Technical"),
];

const jamb = [
  S("english", "Use of English", ["jamb-eng"], 40, "Core", practice(40, 30, "JAMB Use of English is longer inside the full UTME. This is one subject, four options, CBT style.")),
  S("maths", "Mathematics", ["jamb-maths"], 40, "Core", practice(40, 26, "A full UTME is four subjects in two hours. This mock is one subject.")),
  S("biology", "Biology", ["jamb-bio"], 40, "Sciences"),
  S("chemistry", "Chemistry", ["jamb-chem"], 40, "Sciences"),
  S("physics", "Physics", ["jamb-phys"], 40, "Sciences"),
  S("economics", "Economics", ["jamb-econ"], 40, "Social sciences"),
  S("government", "Government", ["jamb-gov"], 40, "Social sciences"),
  S("agriculture", "Agricultural Science", ["jamb-agri", "waec-agri"], 18, "Sciences"),
  S("geography", "Geography", ["jamb-geo", "waec-geo"], 18, "Sciences"),
  S("computer", "Computer Studies", ["jamb-cs", "waec-cs"], 18, "Sciences"),
];

function upperSubjects(opts = {}) {
  const out = [
    S("biology", "Biology", ["upper-bio", "gcse-bio"], 18, "Sciences", standard, { offset: opts.offset || 0 }),
    S("chemistry", "Chemistry", ["upper-chem", "gcse-chem"], 18, "Sciences", standard, { offset: opts.offset || 0 }),
    S("physics", "Physics", ["upper-phys", "gcse-phys"], 18, "Sciences", standard, { offset: opts.offset || 0 }),
    S("maths", "Mathematics", ["upper-maths", "gcse-maths"], 18, "Core", standard, { offset: opts.offset || 0 }),
    S("computer", "Computer Science", ["upper-cs", "gcse-cs"], 16, "Sciences", standard, { offset: opts.offset || 0 }),
    S("geography", "Geography", ["upper-geo", "gcse-geo"], 16, "Sciences", standard, { offset: opts.offset || 0 }),
  ];
  if (opts.english) out.unshift(S("english", opts.english, ["upper-english", "gcse-english"], 18, "Core", standard, { offset: opts.offset || 0 }));
  if (opts.combined) out.push(S("combined", opts.combined, ["upper-integrated", "gcse-combined"], 16, "Sciences"));
  if (opts.further) out.push(S("further-maths", "Further Mathematics", ["upper-fmaths", "gcse-further"], 16, "Mathematics"));
  if (opts.agri) out.push(S("agriculture", "Agricultural Science", ["upper-agri", "waec-agri"], 16, "Sciences"));
  if (opts.health) out.push(S("health", opts.health, ["upper-health", "waec-health"], 16, "Sciences"));
  if (opts.drawing) out.push(S("drawing", "Technical Drawing", ["waec-td"], 16, "Technical"));
  if (opts.econ) out.push(S("economics", "Economics", ["upper-econ", "waec-econ"], 16, "Social sciences", standard, { offset: opts.offset || 0 }));
  if (opts.business) out.push(S("business", "Business", ["upper-business", "bsc-business"], 16, "Social sciences"));
  return out;
}

function advancedSubjects(offset = 0) {
  return [
    S("biology", "Biology", ["alevel-bio", "upper-bio"], 18, "Sciences", standard, { offset }),
    S("chemistry", "Chemistry", ["alevel-chem", "upper-chem"], 18, "Sciences", standard, { offset }),
    S("physics", "Physics", ["alevel-phys", "upper-phys"], 18, "Sciences", standard, { offset }),
    S("maths", "Mathematics", ["alevel-maths"], 18, "Mathematics", standard, { offset }),
    S("further-maths", "Further Mathematics", ["alevel-further"], 16, "Mathematics", standard, { offset }),
    S("computer", "Computer Science", ["alevel-cs", "upper-cs"], 16, "Sciences"),
    S("geography", "Geography", ["alevel-geo", "upper-geo"], 16, "Sciences"),
  ];
}

const bscSpecs = [
  ["accounting", "Accounting", "bsc-accounting", "Business and management"],
  ["economics", "Economics", "bsc-economics", "Business and management"],
  ["business", "Business and management", "bsc-business", "Business and management"],
  ["marketing", "Marketing", "bsc-marketing", "Business and management"],
  ["hr", "Human resource management", "bsc-hr", "Business and management"],
  ["law", "Introduction to law", "bsc-law", "Law and social science"],
  ["psychology", "Psychology", "bsc-psychology", "Law and social science"],
  ["cs", "Computer science", "bsc-cs", "Computing"],
  ["stats", "Statistics", "bsc-statistics", "Mathematics"],
  ["calculus", "Calculus", "bsc-calculus", "Mathematics"],
  ["linalg", "Linear algebra", "bsc-linalg", "Mathematics"],
  ["eng-maths", "Engineering mathematics", "bsc-eng-maths", "Engineering"],
  ["eng-fund", "Engineering fundamentals", "bsc-eng-fund", "Engineering"],
  ["mechanics", "Classical mechanics", "bsc-mechanics", "Physics"],
  ["em", "Electromagnetism", "bsc-em", "Physics"],
  ["quantum", "Quantum physics (introduction)", "bsc-quantum", "Physics"],
  ["biology", "Biology", "bsc-biology", "Life sciences"],
  ["biochem", "Biochemistry", "bsc-biochem", "Life sciences"],
  ["micro", "Microbiology", "bsc-micro", "Life sciences"],
  ["anatomy", "Anatomy and physiology", "bsc-anatomy", "Life sciences"],
  ["genetics", "Genetics", "bsc-genetics", "Life sciences"],
  ["pharmacology", "Pharmacology", "bsc-pharmacology", "Life sciences"],
  ["nursing", "Nursing", "bsc-nursing", "Health"],
  ["organic", "Organic chemistry", "bsc-organic", "Chemistry"],
  ["inorganic", "Inorganic chemistry", "bsc-inorganic", "Chemistry"],
  ["pchem", "Physical chemistry", "bsc-physical-chem", "Chemistry"],
  ["env", "Environmental science", "bsc-env", "Earth and environment"],
  ["geology", "Geology", "bsc-geology", "Earth and environment"],
];

const mscSpecs = [
  ["research", "Research methods", "msc-research", "Research"],
  ["biochem", "Biochemistry", "msc-biochem", "Life sciences"],
  ["data", "Data analysis", "msc-data", "Mathematics"],
  ["stats", "Statistics", "msc-stats", "Mathematics"],
  ["finance", "Finance", "msc-finance", "Business"],
  ["management", "Management", "msc-management", "Business"],
  ["cs", "Computer science", "msc-cs", "Computing"],
  ["nursing", "Nursing", "msc-nursing", "Health"],
  ["env", "Environmental science", "msc-env", "Earth and environment"],
];

const phdSpecs = [
  ["methods", "Research design", ["phd-methods", "msc-research"], "Research"],
  ["ethics", "Research ethics", ["phd-ethics"], "Research"],
  ["stats", "Statistics for research", ["phd-stats", "msc-stats"], "Research"],
  ["argument", "Argument and writing", ["phd-argument"], "Research"],
  ["biochem", "Biochemistry", ["msc-biochem", "bsc-biochem"], "Life sciences"],
  ["genetics", "Genetics", ["bsc-genetics", "msc-biochem"], "Life sciences"],
  ["micro", "Microbiology", ["bsc-micro"], "Life sciences"],
  ["physiology", "Physiology", ["bsc-anatomy"], "Life sciences"],
  ["chemistry", "Chemistry", ["bsc-organic", "bsc-physical-chem"], "Chemistry"],
  ["physics", "Physics", ["bsc-mechanics", "bsc-quantum"], "Physics"],
  ["env", "Environmental science", ["msc-env", "bsc-env"], "Earth and environment"],
  ["cs", "Computer science", ["msc-cs", "bsc-cs"], "Computing"],
];

function degreeExam(id, name, note, specs) {
  return {
    id,
    name,
    note,
    subjects: specs.map(([subjectId, title, tags, group]) =>
      S(subjectId, title, Array.isArray(tags) ? tags : [tags], 16, group, practice(16, 25, "A university practice set. It is not a past paper from any department."))
    ),
  };
}

const degrees = [
  degreeExam("bsc", "Bachelor's degree", "First-degree modules. The same international intro syllabus is used for every country, in English.", bscSpecs),
  degreeExam("msc", "Master's degree", "Taught postgraduate modules.", mscSpecs),
  degreeExam("phd", "PhD", "Upgrade and viva practice: research judgement, plus the science at degree depth.", phdSpecs),
];

function localExams(country) {
  const code = country.code;
  const exams = [];
  const add = (id, name, note, specs) => {
    const subjects = [];
    for (const spec of specs) {
      const subject = emit(`${code}-${id}-${spec.subjectId}`, {
        ...spec,
        title: spec.title,
        exam: `${country.name} · ${name}`,
        about: note,
        notices: spec.notices,
      });
      if (subject) subjects.push(subject);
    }
    if (subjects.length) exams.push({ id, name, note, subjects });
  };

  if (code === "GB") {
    add("gcse", "GCSE", "Usually sat around 16. Original multiple choice for the core of each subject.", gcseCore);
    add("national-5", "National 5", "Scottish secondary qualification, practised here at senior-secondary depth.", upperSubjects({ english: "English", offset: 3, combined: "Science" }));
    add("higher", "Higher", "Scottish Higher, practised here at advanced secondary depth.", advancedSubjects(2));
    add("alevel", "A-level", "Linear A-level subjects. Written papers are longer than this multiple choice.", alevelCore);
    add("btec", "BTEC", "Common BTEC routes. Unit names vary by school.", [
      S("applied-science", "Applied Science", ["gcse-bio", "gcse-chem", "gcse-phys"], 18, "Science"),
      S("business", "Business", ["bsc-business", "upper-business"], 16, "Business"),
      S("it", "Information Technology", ["gcse-cs", "bsc-cs"], 16, "Computing"),
      S("health", "Health and Social Care", ["upper-health", "bsc-nursing"], 16, "Health"),
      S("engineering", "Engineering", ["bsc-eng-fund", "bsc-mechanics"], 16, "Engineering"),
    ]);
  } else if (code === "NG") {
    add("bece", "BECE", "Junior secondary. Basic Science and Basic Technology are on this certificate.", [
      S("english", "English Studies", ["bece-english", "upper-english"], 16, "Core"),
      S("maths", "Mathematics", ["bece-maths", "upper-maths"], 16, "Core"),
      S("basic-science", "Basic Science", ["bece-basic-science", "upper-integrated"], 16, "Sciences"),
      S("basic-tech", "Basic Technology", ["bece-basic-tech"], 16, "Technical"),
      S("business", "Business Studies", ["bece-business"], 16, "Business"),
      S("civic", "Civic Education", ["bece-civic"], 16, "Social"),
      S("phe", "Physical and Health Education", ["bece-phe", "upper-health"], 16, "Health"),
      S("computer", "Computer Studies", ["bece-computer", "upper-cs"], 16, "Sciences"),
      S("agric", "Agricultural Science", ["bece-agric", "upper-agri"], 16, "Sciences"),
      S("crs", "Christian Religious Studies", ["bece-crs"], 14, "Religious studies", standard, { min: 14 }),
      S("irs", "Islamic Religious Studies", ["bece-irs"], 14, "Religious studies", standard, { min: 14 }),
    ]);
    add("waec", "WAEC (WASSCE)", "Senior secondary certificate. Objective practice for the West African syllabus.", wassce);
    add("neco", "NECO (SSCE)", "Senior secondary certificate. Same syllabus family as WASSCE, with a different draw from the pool.", wassce.map((item) => ({ ...item, offset: 8 })));
    add("nabteb", "NABTEB (NBC/NTC)", "Technical and business certificate. General subjects plus the common trades.", [
      S("english", "English Language", ["nabteb-english"], 16, "General"),
      S("maths", "Mathematics", ["nabteb-maths"], 16, "General"),
      S("physics", "Physics", ["nabteb-physics"], 16, "Sciences"),
      S("chemistry", "Chemistry", ["nabteb-chemistry"], 16, "Sciences"),
      S("biology", "Biology", ["nabteb-biology"], 16, "Sciences"),
      S("further-maths", "Further Mathematics", ["nabteb-further-maths"], 16, "Mathematics"),
      S("agriculture", "Agricultural Science", ["nabteb-agriculture"], 16, "Sciences"),
      S("animal", "Animal Science", ["nabteb-animal"], 16, "Sciences"),
      S("geography", "Geography", ["nabteb-geography"], 16, "Sciences"),
      S("ict", "Information and Communications Technology", ["nabteb-ict"], 16, "Sciences"),
      S("economics", "Economics", ["nabteb-economics"], 16, "General"),
      S("government", "Government", ["nabteb-government"], 16, "General"),
      S("literature", "Literature in English", ["nabteb-literature"], 16, "General"),
      S("civic", "Civic Education", ["nabteb-civic"], 16, "General"),
      S("drawing", "Building and Engineering Drawing", ["nabteb-drawing"], 16, "Trade related"),
      S("electricity", "Basic Electricity", ["nabteb-basic-electricity"], 16, "Trade related"),
      S("metal", "General Metal Work", ["nabteb-metalwork"], 16, "Trade related"),
      S("wood", "General Wood Work", ["nabteb-woodwork"], 16, "Trade related"),
      S("building", "Introduction to Building Construction", ["nabteb-building-intro"], 16, "Trade related"),
      S("commerce", "Commerce", ["nabteb-commerce"], 16, "Business"),
      S("electrical", "Electrical Installation and Maintenance", ["nabteb-electrical-install"], 16, "Engineering trades"),
      S("motor", "Motor Vehicle Mechanics", ["nabteb-motor-vehicle"], 16, "Engineering trades"),
      S("welding", "Fabrication and Welding", ["nabteb-welding"], 16, "Engineering trades"),
      S("electronics", "Electronics Works", ["nabteb-electronics"], 16, "Engineering trades"),
      S("mechanical", "Mechanical Engineering Craft", ["nabteb-mechanical"], 14, "Engineering trades", standard, { min: 14 }),
      S("refrigeration", "Refrigeration and Air Conditioning", ["nabteb-refrigeration"], 14, "Engineering trades", standard, { min: 14 }),
      S("carpentry", "Carpentry and Joinery", ["nabteb-carpentry"], 16, "Construction trades"),
      S("plumbing", "Plumbing and Pipe Fitting", ["nabteb-plumbing"], 16, "Construction trades"),
      S("blocklaying", "Bricklaying and Blocklaying", ["nabteb-blocklaying"], 16, "Construction trades"),
      S("catering", "Catering Craft Practice", ["nabteb-catering"], 16, "Service trades"),
      S("computer-craft", "Computer Craft Studies", ["nabteb-computer-craft"], 16, "Service trades"),
      S("bookkeeping", "Book-keeping", ["nabteb-bookkeeping"], 16, "Business trades"),
      S("office", "Office Practice", ["nabteb-office"], 16, "Business trades"),
      S("garment", "Garment Making", ["nabteb-garment"], 14, "Service trades", standard, { min: 14 }),
    ]);
    add("jamb", "JAMB (UTME)", "Computer-based test, four options. Use of English plus the subjects for the course.", jamb);
    add("post-utme", "Post-UTME", "University screening. Papers differ by school. This is original practice, not any university's paper.", [
      S("english", "Use of English", ["putme-english", "jamb-eng"], 16, "Core"),
      S("maths", "Mathematics", ["putme-maths", "jamb-maths"], 16, "Core"),
      S("biology", "Biology", ["putme-bio", "jamb-bio"], 16, "Sciences"),
      S("chemistry", "Chemistry", ["putme-chem", "jamb-chem"], 16, "Sciences"),
      S("physics", "Physics", ["putme-phys", "jamb-phys"], 16, "Sciences"),
      S("economics", "Economics", ["putme-econ", "jamb-econ"], 16, "Social sciences"),
      S("government", "Government", ["putme-gov", "jamb-gov"], 16, "Social sciences"),
    ]);
    add("ijmb", "IJMB", "A-level direct entry, examined through the Interim Joint Matriculation Board at ABU Zaria. Three A-level subjects, plus ordinary-level English or Mathematics if you are remedying a credit.", [
      S("accounting", "Accounting", ["ijmb-accounting"], 18, "A-level"),
      S("arabic", "Arabic", ["ijmb-arabic"], 16, "A-level"),
      S("biology", "Biology", ["ijmb-biology"], 18, "A-level sciences"),
      S("business", "Business Management", ["ijmb-business"], 16, "A-level"),
      S("chemistry", "Chemistry", ["ijmb-chemistry"], 18, "A-level sciences"),
      S("crs", "Christian Religious Studies", ["ijmb-crs"], 16, "A-level"),
      S("economics", "Economics", ["ijmb-economics"], 16, "A-level"),
      S("geography", "Geography", ["ijmb-geography"], 16, "A-level sciences"),
      S("geology", "Geology", ["ijmb-geology"], 16, "A-level sciences"),
      S("government", "Government", ["ijmb-government"], 16, "A-level"),
      S("hausa", "Hausa", ["ijmb-hausa"], 16, "A-level"),
      S("history", "History", ["ijmb-history"], 16, "A-level"),
      S("islamic", "Islamic Studies", ["ijmb-islamic"], 16, "A-level"),
      S("literature", "Literature in English", ["ijmb-literature"], 16, "A-level"),
      S("maths", "Mathematics", ["ijmb-maths"], 18, "A-level sciences"),
      S("physics", "Physics", ["ijmb-physics"], 18, "A-level sciences"),
      S("sociology", "Sociology", ["ijmb-sociology"], 16, "A-level"),
      S("english-ol", "O-level English Language", ["ijmb-english-ol"], 16, "Ordinary level"),
      S("maths-ol", "O-level Mathematics", ["ijmb-maths-ol"], 16, "Ordinary level"),
    ]);
    add("jupeb", "JUPEB", "Foundation and direct entry run through the Joint Universities Preliminary Examinations Board. The nineteen syllabus subjects are listed.", [
      S("crs", "Christian Religious Studies", ["jupeb-crs"], 16, "Arts"),
      S("french", "French", ["jupeb-french"], 16, "Arts"),
      S("history", "History", ["jupeb-history"], 16, "Arts"),
      S("igbo", "Igbo", ["jupeb-igbo"], 16, "Arts"),
      S("islamic", "Islamic Studies", ["jupeb-islamic"], 16, "Arts"),
      S("literature", "Literature in English", ["jupeb-literature"], 16, "Arts"),
      S("music", "Music", ["jupeb-music"], 16, "Arts"),
      S("visual", "Visual Arts", ["jupeb-visual"], 16, "Arts"),
      S("yoruba", "Yoruba", ["jupeb-yoruba"], 16, "Arts"),
      S("accounting", "Accounting", ["jupeb-accounting"], 16, "Management and social sciences"),
      S("business", "Business Studies", ["jupeb-business"], 16, "Management and social sciences"),
      S("economics", "Economics", ["jupeb-economics"], 16, "Management and social sciences"),
      S("geography", "Geography", ["jupeb-geography"], 16, "Management and social sciences"),
      S("government", "Government", ["jupeb-government"], 16, "Management and social sciences"),
      S("agriculture", "Agricultural Science", ["jupeb-agriculture"], 18, "Sciences"),
      S("biology", "Biology", ["jupeb-biology"], 18, "Sciences"),
      S("chemistry", "Chemistry", ["jupeb-chemistry"], 18, "Sciences"),
      S("maths", "Mathematics", ["jupeb-maths"], 18, "Sciences"),
      S("physics", "Physics", ["jupeb-physics"], 18, "Sciences"),
    ]);
  } else {
    const anglophone = ["GH", "KE", "ZA", "US", "CA", "IE", "IN", "AU", "NZ", "PK", "SG", "JM", "TT", "SL", "UG", "TZ", "ZW", "BW", "ZM", "MW", "CM", "PH"].includes(code);
    const africanAgri = ["GH", "KE", "ZA", "UG", "TZ", "ZM", "ZW", "MW", "BW", "SL"].includes(code);
    const senior = (id, name, note, extra = {}) =>
      add(id, name, note, upperSubjects({ english: anglophone ? "English" : null, agri: africanAgri, econ: true, offset: code.charCodeAt(0), ...extra }));
    const table = {
      GH: [
        ["bece", "BECE", "Junior high. Integrated Science is the science paper.", { combined: "Integrated Science", english: "English" }],
        ["wassce", "WASSCE", "West African senior secondary certificate.", { agri: true, further: true, drawing: true, econ: true }],
      ],
      KE: [["kcse", "KCSE", "Kenya Certificate of Secondary Education.", { agri: true, econ: true }]],
      ZA: [["nsc", "NSC (matric)", "National Senior Certificate. Physical Sciences is practised here as chemistry and physics.", { agri: true }]],
      US: [["high-school", "High school course", "Course exams and finals. There is no single national school-leaving paper.", {}]],
      CA: [["secondary", "Secondary school course", "Provincial courses differ. This is core practice in English.", {}]],
      IE: [
        ["junior", "Junior Cycle", "Lower secondary.", { combined: "Science" }],
        ["leaving", "Leaving Certificate", "Senior secondary.", {}],
      ],
      IN: [
        ["cbse-10", "CBSE Class 10", "Science is one paper at this level.", { combined: "Science", english: "English" }],
        ["cbse-12", "CBSE Class 12", "Separate sciences at senior secondary.", {}],
      ],
      AU: [["senior", "Senior secondary", "HSC, VCE, QCE, WACE, SACE or TCE, depending on the state.", {}]],
      NZ: [["ncea", "NCEA", "National Certificate of Educational Achievement.", {}]],
      PK: [
        ["ssc", "SSC", "Secondary school certificate.", { combined: "General Science" }],
        ["hssc", "HSSC", "Higher secondary certificate.", {}],
      ],
      BD: [
        ["ssc", "SSC", "Secondary school certificate.", { combined: "General Science" }],
        ["hsc", "HSC", "Higher secondary certificate.", {}],
      ],
      MY: [
        ["spm", "SPM", "Sijil Pelajaran Malaysia.", { further: true }],
        ["stpm", "STPM", "Sijil Tinggi Persekolahan Malaysia.", {}],
      ],
      SG: [
        ["olevel", "O-Level", "Singapore-Cambridge GCE O-Level.", { further: true }],
        ["alevel", "A-Level", "Singapore-Cambridge GCE A-Level.", {}],
      ],
      JM: [
        ["csec", "CSEC", "Caribbean Secondary Education Certificate.", { agri: true }],
        ["cape", "CAPE", "Caribbean Advanced Proficiency Examination.", {}],
      ],
      TT: [
        ["csec", "CSEC", "Caribbean Secondary Education Certificate.", {}],
        ["cape", "CAPE", "Caribbean Advanced Proficiency Examination.", {}],
      ],
      SL: [
        ["bece", "BECE", "Junior secondary.", { combined: "Integrated Science" }],
        ["wassce", "WASSCE", "West African senior secondary certificate.", { agri: true, further: true }],
      ],
      UG: [
        ["uce", "UCE", "Uganda Certificate of Education.", { agri: true }],
        ["uace", "UACE", "Uganda Advanced Certificate of Education.", {}],
      ],
      TZ: [
        ["csee", "CSEE", "Certificate of Secondary Education Examination.", { agri: true }],
        ["acsee", "ACSEE", "Advanced Certificate of Secondary Education Examination.", {}],
      ],
      EG: [["thanaweya", "Thanaweya Amma", "General secondary certificate. Practice is in English.", {}]],
      DE: [["abitur", "Abitur", "University-entrance qualification. Practice questions are in English.", {}]],
      FR: [["bac", "Baccalauréat", "Practice questions are in English. The real papers are in French.", {}]],
      NL: [["vwo", "VWO", "Pre-university education. Practice questions are in English.", {}]],
      ES: [["bachillerato", "Bachillerato", "Practice questions are in English.", {}]],
      PH: [["senior", "Senior high school", "Core academic subjects.", {}]],
      LK: [
        ["olevel", "O-Level", "GCE Ordinary Level.", {}],
        ["alevel", "A-Level", "GCE Advanced Level.", {}],
      ],
      NP: [
        ["see", "SEE", "Secondary Education Examination.", { combined: "Science" }],
        ["grade12", "Grade 12", "School-leaving year.", {}],
      ],
      AE: [["secondary", "Secondary certificate", "Ministry and emirate secondary courses.", {}]],
      SA: [["secondary", "Secondary (Thanawi)", "General secondary.", {}]],
      KW: [["secondary", "Secondary certificate", "General secondary.", {}]],
      QA: [["secondary", "Secondary certificate", "General secondary.", {}]],
      OM: [["secondary", "General education diploma", "Secondary leaving certificate.", {}]],
      BH: [["secondary", "Secondary certificate", "General secondary.", {}]],
      JO: [["tawjihi", "Tawjihi", "General secondary education certificate.", {}]],
      ZW: [
        ["olevel", "O-Level", "School certificate.", { agri: true }],
        ["alevel", "A-Level", "Advanced level.", {}],
      ],
      BW: [["bgcse", "BGCSE", "Botswana GCSE.", { agri: true }]],
      RW: [["secondary", "Secondary leaving exam", "Upper secondary. Practice is in English.", {}]],
      CM: [
        ["olevel", "GCE Ordinary Level", "English-system O-level.", {}],
        ["alevel", "GCE Advanced Level", "English-system A-level.", {}],
      ],
      ET: [["euee", "University entrance exam", "Secondary leaving and entrance. Practice is in English.", {}]],
      ZM: [["certificate", "School Certificate", "Senior secondary.", { agri: true }]],
      MW: [["msce", "MSCE", "Malawi School Certificate of Education.", { agri: true }]],
    };
    const rows = table[code] || [["secondary", "Secondary leaving exam", "Core subjects. Practice is in English.", {}]];
    for (const [id, name, note, extra] of rows) {
      if (String(id).includes("alevel") || id === "cape" || id === "uace" || id === "acsee" || id === "stpm" || id === "hssc" || id === "hsc" || id === "cbse-12" || id === "leaving" || id === "higher") {
        add(id, name, note, id === "leaving" || id === "cbse-12" || id === "hssc" || id === "hsc" ? upperSubjects({ english: anglophone ? "English" : null, offset: 5, ...extra }) : advancedSubjects(4));
      } else if (extra.combined && !extra.agri && id !== "wassce") {
        senior(id, name, note, extra);
      } else {
        senior(id, name, note, extra);
      }
    }
    if (["AE", "KW", "QA", "OM", "BH", "MY", "SG"].includes(code)) {
      const subjects = [];
      for (const spec of gcseCore) {
        const subject = emit(`gb-gcse-${spec.subjectId}`, {
          ...spec,
          title: spec.title,
          exam: "British curriculum GCSE",
          about: "The same original GCSE bank used for the UK list.",
        });
        if (subject) subjects.push({ ...subject, id: spec.subjectId });
      }
      if (subjects.length) exams.push({ id: "gcse-british", name: "British curriculum GCSE", note: "For schools following the English GCSE. Same original banks as the UK GCSE list.", subjects });
    }
  }
  return exams;
}

function paper(group, id, name, tag, note, mock) {
  return { group, subjectId: id, title: name, tags: [tag], count: 16, mock: mock || practice(16, 25, note), about: note };
}

const professionalDefs = [
  ["Accounting and finance", "acca", "ACCA", "Applied Knowledge, Applied Skills and Strategic Professional. The real skills pass mark is 50%.", [
    ["bt", "Business and Technology", "acca-bt", "Applied Knowledge"],
    ["ma", "Management Accounting", "acca-ma", "Applied Knowledge"],
    ["fa", "Financial Accounting", "acca-fa", "Applied Knowledge"],
    ["lw", "Corporate and Business Law", "acca-lw", "Applied Skills"],
    ["pm", "Performance Management", "acca-pm", "Applied Skills"],
    ["fr", "Financial Reporting", "acca-fr", "Applied Skills"],
    ["aa", "Audit and Assurance", "acca-aa", "Applied Skills"],
    ["fm", "Financial Management", "acca-fm", "Applied Skills"],
    ["sbl", "Strategic Business Leader", "acca-sbl", "Strategic Professional"],
    ["sbr", "Strategic Business Reporting", "acca-sbr", "Strategic Professional"],
    ["afm", "Advanced Financial Management", "acca-afm", "Strategic Professional options"],
    ["apm", "Advanced Performance Management", "acca-apm", "Strategic Professional options"],
    ["aaa", "Advanced Audit and Assurance", "acca-aaa", "Strategic Professional options"],
  ]],
  ["Accounting and finance", "cima", "CIMA", "Certificate in Business Accounting, then Operational, Management and Strategic objective tests.", [
    ["ba1", "BA1 Fundamentals of Business Economics", "cima-ba1"],
    ["ba2", "BA2 Fundamentals of Management Accounting", "cima-ba2"],
    ["ba3", "BA3 Fundamentals of Financial Accounting", "cima-ba3"],
    ["ba4", "BA4 Fundamentals of Ethics and Governance", "cima-ba4"],
    ["e1", "E1 Managing Finance in a Digital World", "cima-e1"],
    ["p1", "P1 Management Accounting", "cima-p1"],
    ["f1", "F1 Financial Reporting", "cima-f1"],
    ["e2", "E2 Managing Performance", "cima-e2"],
    ["p2", "P2 Advanced Management Accounting", "cima-p2"],
    ["f2", "F2 Advanced Financial Reporting", "cima-f2"],
    ["e3", "E3 Strategic Management", "cima-e3"],
    ["p3", "P3 Risk Management", "cima-p3"],
    ["f3", "F3 Financial Strategy", "cima-f3"],
  ]],
  ["Accounting and finance", "icaew", "ICAEW ACA", "Next Generation ACA certificate and professional papers. Certificate pass mark on the real exams is 55%.", [
    ["af", "Accounting Fundamentals", "icaew-af"],
    ["arf", "Assurance and Risk Fundamentals", "icaew-arf"],
    ["bip", "Business Insight and Performance", "icaew-bip"],
    ["bl", "Business Law", "icaew-bl"],
    ["se", "Sustainability and Ethics", "icaew-se"],
    ["tf", "Tax Fundamentals", "icaew-tf"],
    ["aa", "Audit and Assurance", "icaew-aa"],
    ["far", "Financial Accounting and Reporting", "icaew-far"],
    ["fm", "Financial Management", "icaew-fm"],
    ["bst", "Business Strategy and Technology", "icaew-bst"],
    ["cr", "Corporate Reporting", "icaew-cr"],
    ["sbm", "Strategic Business Management", "icaew-sbm"],
  ]],
  ["Accounting and finance", "aat", "AAT", "A selection of the current Level 2, 3 and 4 units.", [
    ["l2", "Level 2 Introduction to Bookkeeping", "aat-l2-bookkeeping"],
    ["l3", "Level 3 Financial Accounting", "aat-l3-accounts"],
    ["l3tax", "Level 3 Tax Processes", "aat-l3-tax"],
    ["l4", "Level 4 Drafting and Interpreting Financial Statements", "aat-l4-drafting"],
    ["l4m", "Level 4 Applied Management Accounting", "aat-l4-management"],
  ]],
  ["Accounting and finance", "cfa-l1", "CFA Level I", "Topic practice. The real exam uses a scaled score, not this percentage.", [
    ["ethics", "Ethics", "cfa-l1-ethics"],
    ["quant", "Quantitative Methods", "cfa-l1-quant"],
    ["econ", "Economics", "cfa-l1-econ"],
    ["fsa", "Financial Statement Analysis", "cfa-l1-fsa"],
    ["corp", "Corporate Issuers", "cfa-l1-corporate"],
    ["equity", "Equity", "cfa-l1-equity"],
    ["fixed", "Fixed Income", "cfa-l1-fixed"],
    ["deriv", "Derivatives", "cfa-l1-derivatives"],
    ["alt", "Alternative Investments", "cfa-l1-alt"],
    ["port", "Portfolio Management", "cfa-l1-portfolio"],
  ]],
  ["Accounting and finance", "cfa-l2", "CFA Level II", "Item-set style practice with short original vignettes.", [
    ["ethics", "Ethics", "cfa-l2-ethics"],
    ["fsa", "Financial Statement Analysis", "cfa-l2-fsa"],
    ["equity", "Equity", "cfa-l2-equity"],
    ["fixed", "Fixed Income", "cfa-l2-fixed"],
    ["port", "Portfolio Management", "cfa-l2-portfolio"],
  ]],
  ["Accounting and finance", "cfa-l3", "CFA Level III", "Portfolio and wealth practice. Not a constructed-response paper.", [
    ["ethics", "Ethics", "cfa-l3-ethics"],
    ["port", "Portfolio Management", "cfa-l3-portfolio"],
    ["wealth", "Wealth Planning", "cfa-l3-wealth"],
    ["inst", "Institutional", "cfa-l3-institutional"],
  ]],
  ["Accounting and finance", "ican", "ICAN (Nigeria)", "Institute of Chartered Accountants of Nigeria. Foundation, skills and professional papers.", [
    ["fa", "Foundation: Financial Accounting", "ican-f-accounting"],
    ["fm", "Foundation: Management", "ican-f-management"],
    ["law", "Foundation: Business Law", "ican-f-law"],
    ["quant", "Foundation: Quantitative Techniques", "ican-f-quant"],
    ["rep", "Skills: Financial Reporting", "ican-s-reporting"],
    ["aud", "Skills: Audit", "ican-s-audit"],
    ["tax", "Skills: Taxation", "ican-s-tax"],
    ["perf", "Skills: Performance Management", "ican-s-performance"],
    ["prep", "Professional: Corporate Reporting", "ican-p-reporting"],
    ["sfm", "Professional: Strategic Financial Management", "ican-p-sfm"],
  ]],
  ["Accounting and finance", "cpa", "CPA (US)", "Uniform CPA Examination core and discipline practice.", [
    ["far", "Financial Accounting and Reporting", "cpa-far"],
    ["aud", "Auditing and Attestation", "cpa-aud"],
    ["reg", "Taxation and Regulation", "cpa-reg"],
    ["bar", "Business Analysis and Reporting", "cpa-bar"],
    ["isc", "Information Systems and Controls", "cpa-isc"],
  ]],
  ["People and projects", "cipd", "CIPD", "Level 5 associate-style units.", [
    ["5co01", "Organisational performance and culture", "cipd-5co01"],
    ["5co02", "Evidence-based practice", "cipd-5co02"],
    ["5co03", "Professional behaviours and valuing people", "cipd-5co03"],
    ["5hr", "People practice", "cipd-5hr"],
  ]],
  ["People and projects", "cim", "CIM", "Certificate and diploma style marketing.", [
    ["l4", "Applied Marketing", "cim-l4-marketing"],
    ["digital", "Digital Marketing", "cim-l4-digital"],
    ["strategy", "Marketing Strategy", "cim-l6-strategy"],
  ]],
  ["People and projects", "pmp", "PMP", "The real exam is 180 questions. This is a short original set across the three domains.", [
    ["people", "People", "pmp-people"],
    ["process", "Process", "pmp-process"],
    ["business", "Business environment", "pmp-business"],
  ]],
  ["People and projects", "prince2", "PRINCE2 Foundation", "Foundation principles, themes and processes.", [
    ["foundation", "Foundation", "prince2-foundation"],
  ]],
  ["People and projects", "capm", "CAPM", "Certified Associate in Project Management style practice.", [
    ["capm", "Practice set", "capm"],
  ]],
  ["IT", "comptia-a", "CompTIA A+", "Core 1 and Core 2. Not the official exam.", [
    ["core1", "Core 1", "comptia-a-core1"],
    ["core2", "Core 2", "comptia-a-core2"],
  ]],
  ["IT", "security", "CompTIA Security+", "Security+ style practice.", [
    ["sy0", "Practice set", "comptia-sec"],
  ]],
  ["IT", "aws", "AWS Cloud Practitioner", "CLF-style practice on the cloud practitioner syllabus.", [
    ["clf", "Practice set", "aws-cp"],
  ]],
  ["IT", "ccna", "Cisco CCNA", "Associate-level networking.", [
    ["ccna", "Practice set", "ccna"],
  ]],
  ["IT", "az900", "Microsoft Azure Fundamentals", "AZ-900 style practice.", [
    ["az", "Practice set", "az-900"],
  ]],
  ["Law", "sqe1", "SQE1", "England and Wales solicitors' qualifying exam, functioning legal knowledge. The real FLK papers are much longer.", [
    ["flk1", "FLK1", "sqe1-flk1"],
    ["flk2", "FLK2", "sqe1-flk2"],
  ]],
  ["Health and pharmacy", "nclex", "NCLEX-RN style", "Client-needs practice. The real exam is computer-adaptive and is not this set.", [
    ["rn", "Practice set", "nclex-rn"],
  ]],
  ["Health and pharmacy", "plab", "PLAB 1 style", "The real PLAB 1 is 180 single-best-answer items in three hours. This is a short original set.", [
    ["akt", "Practice set", "plab1"],
  ]],
  ["Health and pharmacy", "ukmla", "UKMLA AKT style", "Applied knowledge test style. Not the General Medical Council's papers.", [
    ["akt", "Practice set", "ukmla"],
  ]],
  ["Health and pharmacy", "gphc", "GPhC registration style", "Pharmacy registration assessment style, including calculations with the numbers in the question.", [
    ["reg", "Practice set", "gphc"],
  ]],
  ["Health and pharmacy", "usmle", "USMLE Step 1 style", "Foundational science. Not a Step 1 form.", [
    ["step", "Practice set", "usmle1"],
  ]],
  ["Health and pharmacy", "mdcn", "MDCN assessment style", "Medical and Dental Council of Nigeria style items for a licensing revision set.", [
    ["assess", "Practice set", "mdcn"],
  ]],
  ["Health and pharmacy", "pcn", "PCN assessment style", "Pharmacists Council of Nigeria style practice.", [
    ["assess", "Practice set", "pcn"],
  ]],
];

const admissionDefs = [
  ["University admissions", "sat", "SAT", "Digital SAT. A full test is two Reading and Writing modules (54 questions, 64 minutes) and two Math modules (44 questions, 70 minutes). This practice is one module of each.", [
    ["rw", "Reading and Writing", "sat-rw", practice(27, 32, "One Reading and Writing module. The full section is two modules.")],
    ["math", "Math", "sat-math", practice(22, 35, "One Math module. The full section is two modules.")],
  ]],
  ["University admissions", "act", "ACT", "Section practice. The real test times the whole battery in one sitting.", [
    ["english", "English", "act-english", practice(18, 15, "A shortened English section.")],
    ["math", "Math", "act-math", practice(18, 20, "A shortened Math section.")],
    ["reading", "Reading", "act-reading", practice(16, 20, "One original passage set.")],
    ["science", "Science", "act-science", practice(18, 20, "Original data and study descriptions.")],
  ]],
  ["University admissions", "gre", "GRE General", "The real test also times an unscored or research section. Writing here is a prompt, not an official score.", [
    ["verbal", "Verbal Reasoning", "gre-verbal", practice(18, 20, "Shortened verbal practice.")],
    ["quant", "Quantitative Reasoning", "gre-quant", practice(18, 25, "Shortened quantitative practice.")],
    ["aw", "Analytical Writing", "gre-aw", { count: 1, minutes: 30, passPercent: null, note: "One issue essay. 30 minutes. Score it with the checklist." }],
  ]],
  ["University admissions", "gmat", "GMAT", "Focus-edition style sections, shortened.", [
    ["quant", "Quantitative", "gmat-quant", practice(16, 25, "Shortened quantitative practice.")],
    ["verbal", "Verbal", "gmat-verbal", practice(16, 25, "Shortened verbal practice.")],
    ["di", "Data Insights", "gmat-di", practice(16, 25, "Tables are written in the question, not shown as an image.")],
  ]],
  ["Medicine, law and dentistry", "mcat", "MCAT", "The real test is about seven and a half hours. Each section here is a short original set.", [
    ["cp", "Chemical and Physical Foundations", "mcat-cp", practice(18, 30, "The real section is 59 questions in 95 minutes.")],
    ["cars", "Critical Analysis and Reasoning", "mcat-cars", practice(18, 30, "The real section is 53 questions in 90 minutes.")],
    ["bb", "Biological and Biochemical Foundations", "mcat-bb", practice(18, 30, "The real section is 59 questions in 95 minutes.")],
    ["ps", "Psychological and Social Foundations", "mcat-ps", practice(18, 30, "The real section is 59 questions in 95 minutes.")],
  ]],
  ["Medicine, law and dentistry", "ucat", "UCAT", "Verbal, decision, quantitative and situational judgement. Abstract reasoning needs figures, so it is not in this set.", [
    ["vr", "Verbal Reasoning", "ucat-vr", practice(14, 12, "Shortened. Some items use three options: true, false, or can't tell.")],
    ["dm", "Decision Making", "ucat-dm", practice(14, 16, "Shortened syllogisms and tables.")],
    ["qr", "Quantitative Reasoning", "ucat-qr", practice(14, 14, "Shortened.")],
    ["sjt", "Situational Judgement", "ucat-sjt", practice(14, 14, "Appropriateness items. The real test uses a specific scoring key.")],
  ]],
  ["Medicine, law and dentistry", "bmat", "BMAT-style", "The BMAT itself was withdrawn. This is original practice in that style, for thinking skills and science.", [
    ["ts", "Thinking skills", "bmat-ts", practice(14, 20, "Style practice only.")],
    ["sci", "Scientific knowledge", "bmat-sci", practice(16, 20, "Style practice only.")],
  ]],
  ["Medicine, law and dentistry", "lsat", "LSAT-style", "Logical reasoning and reading comprehension. The real test is longer and includes its own timing.", [
    ["lr", "Logical Reasoning", "lsat-lr", practice(16, 20, "Shortened.")],
    ["rc", "Reading Comprehension", "lsat-rc", practice(12, 20, "One original passage.")],
  ]],
  ["Medicine, law and dentistry", "dat", "DAT", "Natural sciences, quantitative reasoning and reading. Perceptual ability needs figures and is not included.", [
    ["ns", "Natural Sciences", "dat-ns", practice(16, 20, "Survey of biology and chemistry.")],
    ["qr", "Quantitative Reasoning", "dat-qr", practice(16, 18, "Shortened.")],
    ["rc", "Reading Comprehension", "dat-rc", practice(16, 20, "One original passage.")],
  ]],
  ["Medicine, law and dentistry", "gre-subject", "GRE subject-style science", "Older GRE subject tests are not all still offered. These are original sets in that style.", [
    ["bio", "Biology", "gre-bio", practice(16, 25, "Subject-style practice.")],
    ["chem", "Chemistry", "gre-chem", practice(16, 25, "Subject-style practice.")],
    ["phys", "Physics", "gre-phys", practice(16, 25, "Subject-style practice.")],
  ]],
  ["English language", "ielts-ac", "IELTS Academic", "Listening here uses a printed transcript, not audio. Writing and speaking are timed prompts with a checklist.", [
    ["listen", "Listening", "ielts-listen", practice(12, 15, "Transcript practice. The real section is audio and lasts about 30 minutes.")],
    ["read", "Reading", "ielts-ac-read", practice(12, 20, "One or two original passages. A real reading paper is three passages in 60 minutes.")],
    ["write", "Writing", "ielts-ac-write", { count: 1, minutes: 40, passPercent: null, note: "Task 2 is 40 minutes and at least 250 words. Task 1, if included, is 20 minutes." }],
    ["speak", "Speaking", "ielts-speak", { count: 1, minutes: 11, passPercent: null, note: "A shortened speaking run. The real test is 11 to 14 minutes with an examiner." }],
  ]],
  ["English language", "ielts-gt", "IELTS General Training", "General Training reading and writing. Speaking is shared with Academic.", [
    ["read", "Reading", "ielts-gt-read", practice(12, 20, "Notices and a short factual text. The real paper is 60 minutes.")],
    ["write", "Writing", "ielts-gt-write", { count: 1, minutes: 40, passPercent: null, note: "A letter and an essay. The letter is 20 minutes. The essay is 40." }],
  ]],
  ["English language", "toefl", "TOEFL iBT", "Reading and a lecture transcript. Writing and speaking are prompts.", [
    ["read", "Reading", "toefl-read", practice(14, 20, "Shortened.")],
    ["listen", "Listening", "toefl-listen", practice(12, 15, "Transcript, not audio.")],
    ["write", "Writing", "toefl-write", { count: 1, minutes: 20, passPercent: null, note: "A timed writing prompt." }],
    ["speak", "Speaking", "toefl-speak", { count: 1, minutes: 5, passPercent: null, note: "A timed speaking prompt." }],
  ]],
  ["English language", "pte", "PTE Academic", "Shortened academic English practice.", [
    ["read", "Reading", "pte-read", practice(12, 20, "Shortened.")],
    ["listen", "Listening", "pte-listen", practice(10, 15, "Transcript, not audio.")],
    ["write", "Writing", "pte-write", { count: 1, minutes: 20, passPercent: null, note: "A timed writing prompt." }],
    ["speak", "Speaking", "pte-speak", { count: 1, minutes: 5, passPercent: null, note: "A timed speaking prompt." }],
  ]],
  ["English language", "duolingo", "Duolingo English Test", "Question types used by the test: vocabulary, reading, and a short writing and speaking prompt. It is not adaptive here.", [
    ["items", "Question types", "duolingo-eng", practice(16, 12, "A fixed set, not the adaptive test.")],
    ["write", "Writing", "duolingo-write", { count: 1, minutes: 5, passPercent: null, note: "A short writing prompt." }],
    ["speak", "Speaking", "duolingo-speak", { count: 1, minutes: 3, passPercent: null, note: "A short speaking prompt." }],
  ]],
  ["English language", "b2", "Cambridge B2 First", "Reading and Use of English, plus a writing prompt.", [
    ["use", "Reading and Use of English", "cam-b2", practice(16, 25, "Shortened.")],
    ["write", "Writing", "cam-b2-write", { count: 1, minutes: 40, passPercent: null, note: "A B2 writing prompt." }],
  ]],
  ["English language", "c1", "Cambridge C1 Advanced", "Reading and Use of English, plus a writing prompt.", [
    ["use", "Reading and Use of English", "cam-c1", practice(16, 30, "Shortened.")],
    ["write", "Writing", "cam-c1-write", { count: 1, minutes: 45, passPercent: null, note: "A C1 writing prompt." }],
  ]],
];

function examsFromDefs(defs) {
  const exams = [];
  for (const [group, id, name, note, papers] of defs) {
    const subjects = [];
    for (const [subjectId, title, tag, mockOrGroup] of papers) {
      const mock = mockOrGroup && mockOrGroup.count ? mockOrGroup : practice(16, 25, note);
      const subgroup = typeof mockOrGroup === "string" ? mockOrGroup : group;
      const subject = emit(`${id}-${subjectId}`, {
        subjectId,
        title,
        tags: [tag],
        count: mock.count || 16,
        min: tag.endsWith("-write") || tag.endsWith("-speak") || tag.endsWith("-aw") ? 1 : 12,
        mock,
        group: subgroup,
        exam: name,
        about: note,
      });
      if (subject) subjects.push(subject);
    }
    if (subjects.length) exams.push({ id, name, note, subjects });
  }
  return exams;
}

const sharedProfessional = examsFromDefs(professionalDefs);
const sharedAdmissions = examsFromDefs(admissionDefs);

const local = {};
for (const country of COUNTRIES) {
  const education = localExams(country);
  const driving =
    country.code === "GB"
      ? emit("gb-driving", {
          subjectId: "car",
          title: "Car theory test",
          tags: ["driving"],
          count: 152,
          min: 150,
          exam: "UK car theory test",
          about: "Original multiple-choice questions on Highway Code topics for England, Scotland and Wales.",
          notices: [
            "The real multiple-choice part is 50 questions in 57 minutes. The pass mark is 43 out of 50.",
            "Three of those questions usually follow a short silent video, and there is then a separate hazard-perception test. Quire has no video and no hazard clips.",
            "In Wales the usual limit on streets with lighting is 20 mph. In England and Scotland it is 30 mph unless signs say otherwise.",
          ],
          mock: {
            count: 50,
            minutes: 57,
            passCount: 43,
            passOutOf: 50,
            passPercent: 86,
            note: "50 questions, 57 minutes, pass mark 43. No hazard-perception clips.",
          },
        })
      : emit(`drv-${country.code.toLowerCase()}`, {
          subjectId: "theory",
          title: "Theory test",
          questions: drivingQuestions(country).map((item, index) => ({ ...item, tags: ["local-driving"], id: `d${index}` })),
          min: 16,
          exam: `${country.name} driving theory`,
          about: `Core rules for ${country.name}: which side to drive on, the speed unit, and habits that are safe everywhere. Local limits and signs differ.`,
          notices: [`This is not the official question bank. Check the current official handbook for ${country.name}.`],
          mock: practice(16, 20, "A short practice, not the official theory test."),
        });
  const citizenship =
    country.code === "GB"
      ? emit("gb-life", {
          subjectId: "life",
          title: "Life in the UK test",
          tags: ["life"],
          count: 151,
          min: 150,
          exam: "Life in the UK",
          about: "Original questions across the handbook topics: values, history, society, government and the law.",
          notices: [
            "The real test is 24 questions in 45 minutes. The pass mark is 75%, which is 18 out of 24.",
            "The real test can also ask you to pick two answers, or to mark a statement true or false. This bank uses one correct answer.",
            "The official handbook is the only text the real test is based on. Names of office-holders and some figures change, so they are not asked here.",
          ],
          mock: {
            count: 24,
            minutes: 45,
            passCount: 18,
            passOutOf: 24,
            passPercent: 75,
            note: "24 questions, 45 minutes, pass mark 18 out of 24.",
          },
        })
      : emit(`civ-${country.code.toLowerCase()}`, {
          subjectId: "civics",
          title: "Citizenship and institutions",
          questions: civicsQuestions(country),
          min: 16,
          exam: `${country.name}`,
          about: `Original questions on the public institutions of ${country.name}. Many countries do not have a single settlement test like Life in the UK.`,
          notices: ["Not an official government question bank. Check the current official guide if you are applying for citizenship or settlement."],
          mock: practice(16, 20, "A short practice on public facts."),
        });
  local[country.code] = {
    education,
    driving: driving
      ? [{ id: "theory", name: country.code === "GB" ? "Car theory test" : "Theory test", note: driving.mock.note, bank: driving.bank, count: driving.count, mock: driving.mock }]
      : [],
    citizenship: citizenship
      ? [{ id: "test", name: country.code === "GB" ? "Life in the UK test" : "Citizenship and institutions", note: citizenship.mock.note, bank: citizenship.bank, count: citizenship.count, mock: citizenship.mock }]
      : [],
  };
}

const sharedDegrees = degrees
  .map((exam) => {
    const subjects = [];
    for (const spec of exam.subjects) {
      const subject = emit(`uni-${exam.id}-${spec.subjectId}`, {
        ...spec,
        exam: exam.name,
        about: exam.note,
      });
      if (subject) subjects.push(subject);
    }
    return { ...exam, subjects };
  })
  .filter((exam) => exam.subjects.length);

const bankDir = new URL("data/banks/", root);
await mkdir(bankDir, { recursive: true });
const keep = new Set();
for (const pack of written) {
  keep.add(`${pack.id}.json`);
  await writeFile(new URL(`data/banks/${pack.id}.json`, root), JSON.stringify(pack));
}
for (const name of await readdir(bankDir)) {
  if (name.endsWith(".json") && !keep.has(name)) await unlink(new URL(`data/banks/${name}`, root));
}

const catalog = {
  categories: CATEGORIES,
  countries: COUNTRIES.map(({ code, name, region, also }) => ({ code, name, region, also })),
  local,
  shared: {
    degrees: sharedDegrees,
    professional: sharedProfessional,
    admissions: sharedAdmissions,
  },
};
await writeFile(new URL("data/catalog.json", root), JSON.stringify(catalog));

const perBank = {};
for (const pack of written) perBank[pack.id] = pack.questions.length + pack.prompts.length;
const counts = {
  countries: COUNTRIES.length,
  categories: CATEGORIES.length,
  exams: 0,
  subjects: 0,
  banks: written.length,
  questions: written.reduce((sum, pack) => sum + pack.questions.length + pack.prompts.length, 0),
  gaps,
  perBank,
  levelsPerCountry: {},
};
for (const country of COUNTRIES) {
  const education = local[country.code].education.length;
  const levels = education + local[country.code].driving.length + local[country.code].citizenship.length;
  counts.levelsPerCountry[country.code] = {
    name: country.name,
    education,
    driving: local[country.code].driving.length,
    citizenship: local[country.code].citizenship.length,
    professional: sharedProfessional.length,
    admissions: sharedAdmissions.length,
    degrees: sharedDegrees.length,
    listedLevels: levels + sharedDegrees.length,
  };
  counts.exams += levels + sharedDegrees.length + sharedProfessional.length + sharedAdmissions.length;
  counts.subjects += local[country.code].education.reduce((sum, exam) => sum + exam.subjects.length, 0);
  counts.subjects += (local[country.code].driving.length ? 1 : 0) + (local[country.code].citizenship.length ? 1 : 0);
}
counts.subjects += sharedDegrees.reduce((sum, exam) => sum + exam.subjects.length, 0);
counts.subjects += sharedProfessional.reduce((sum, exam) => sum + exam.subjects.length, 0);
counts.subjects += sharedAdmissions.reduce((sum, exam) => sum + exam.subjects.length, 0);
const { examStyle } = await import("../js/formats.js");
const { familyFor, GENERATOR_ESTIMATE } = await import("../js/generators.js");
const { VARIANT_COUNT } = await import("../js/variants.js");
const paperModes = {};
const banksUsingAGenerator = {};
for (const pack of written) {
  const style = examStyle(pack);
  paperModes[style.mode] = (paperModes[style.mode] || 0) + 1;
  const family = familyFor(pack);
  if (family) banksUsingAGenerator[family] = (banksUsingAGenerator[family] || 0) + 1;
}
const fixedQuestions = written.reduce((sum, pack) => sum + pack.questions.length, 0);
counts.runtime = {
  fixedQuestions,
  stemVariantsPerItem: VARIANT_COUNT,
  wordedItems: fixedQuestions * VARIANT_COUNT,
  generatorEstimates: GENERATOR_ESTIMATE,
  banksUsingAGenerator,
  paperModes,
};
await writeFile(new URL("data/counts.json", root), JSON.stringify(counts, null, 2));
console.log(`banks ${counts.banks} questions ${counts.questions} gaps ${gaps.length}`);
if (gaps.length) {
  console.log(gaps.slice(0, 40).map((gap) => `${gap.id} ${gap.have}/${gap.need} [${gap.tags.join(",")}]`).join("\n"));
}
