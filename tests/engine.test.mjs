import assert from "node:assert/strict";
import { generateQuestion, freshQuestions, familyFor } from "../js/generators.js";
import { expandQuestion } from "../js/variants.js";
import { pointHit, markPart, partScore } from "../js/marking.js";
import { examStyle, supplySummary } from "../js/formats.js";
import { theoryQuestions } from "../js/theory.js";

globalThis.localStorage = {
  store: new Map(),
  getItem(key) {
    return this.store.has(key) ? this.store.get(key) : null;
  },
  setItem(key, value) {
    this.store.set(key, String(value));
  },
  removeItem(key) {
    this.store.delete(key);
  },
};

const { arrangeUnseen, markSeen, clearBank } = await import("../js/store.js");

function validMcq(item) {
  assert.equal(item.choices.length, 4);
  assert.ok(item.answer >= 0 && item.answer < 4);
  assert.ok(item.why && item.why.length > 8);
  assert.equal(new Set(item.choices).size, 4);
}

for (const family of ["maths", "physics", "chemistry", "accounting", "stats", "economics", "english"]) {
  const made = [];
  for (let seed = 1; seed <= 40; seed += 1) {
    const item = generateQuestion(family, seed * 17 + 3);
    validMcq(item);
    made.push(item.q);
  }
  assert.ok(new Set(made).size >= 8, `${family} produced too few variants`);
}

const batch = freshQuestions("maths", 8, []);
assert.equal(batch.length, 8);
assert.equal(new Set(batch.map((item) => item.q)).size, 8);

const expanded = expandQuestion({ id: "q1", q: "Which of the following is a prime?", choices: ["2", "4", "6", "8"], answer: 0, why: "2." });
assert.ok(expanded.length >= 3);
assert.ok(expanded.some((item) => item.id.includes("~v")));

assert.equal(pointHit("The process is photosynthesis and the gas is carbon dioxide.", { keys: ["photosynthesis"] }), true);
assert.equal(pointHit("I wrote about rain.", { keys: ["photosynthesis"] }), false);
const marked = markPart("photosynthesis uses carbon dioxide", {
  marks: 2,
  points: [
    { text: "Photosynthesis", marks: 1, keys: ["photosynthesis"] },
    { text: "Carbon dioxide", marks: 1, keys: ["carbon dioxide"] },
  ],
});
assert.equal(marked.suggested, 2);
assert.equal(partScore(marked, { 0: false, 1: true }), 1);

const life = examStyle({ id: "gb-life", title: "Life in the UK", questions: [] });
assert.equal(life.mode, "mcq");
assert.equal(life.papers[0].count, 24);
assert.equal(life.papers[0].passCount, 18);

const driving = examStyle({ id: "gb-driving", title: "Car theory", questions: [] });
assert.equal(driving.papers[0].count, 50);
assert.equal(driving.papers[0].passCount, 43);

const waec = examStyle({ id: "NG-waec-biology", title: "Biology", exam: "WAEC", questions: [] });
assert.equal(waec.mode, "mixed");
assert.equal(waec.papers[0].kind, "mcq");
assert.equal(waec.papers[0].count, 50);
assert.equal(waec.papers[1].kind, "written");
assert.match(waec.formatNote, /Paper 1/);
assert.match(waec.formatNote, /Paper 2/);

const uni = examStyle({ id: "uni-bsc-biology", title: "Biology", questions: [] });
assert.equal(uni.mode, "written");
assert.ok(uni.papers.every((paper) => paper.kind === "written"));

const strategic = examStyle({ id: "acca-sbl", title: "Strategic Business Leader", questions: [] });
assert.equal(strategic.mode, "written");

const knowledge = examStyle({ id: "acca-fa", title: "Financial Accounting", mock: { count: 16, minutes: 20 }, questions: [] });
assert.equal(knowledge.mode, "mcq");

const jamb = examStyle({ id: "NG-jamb-english", title: "Use of English", questions: [] });
assert.equal(jamb.mode, "mcq");

const writing = examStyle({ id: "ielts-ac-write", title: "Writing", prompts: [{ id: "p" }], questions: [] });
assert.equal(writing.mode, "written");

const theory = theoryQuestions({ id: "NG-waec-biology", title: "Biology" });
assert.ok(theory.length >= 4);
assert.ok(theory[0].parts[0].points[0].keys.length);

const mathsSupply = supplySummary({ id: "GB-gcse-maths", title: "Mathematics", questions: Array.from({ length: 42 }, () => ({ choices: ["a"] })) });
assert.ok(mathsSupply.estimate > 1000);
assert.match(mathsSupply.label, /fresh calculations/);

const items = [
  { id: "a", q: "A" },
  { id: "b", q: "B" },
  { id: "c", q: "C" },
];
markSeen("bank", ["a"]);
const ordered = arrangeUnseen("bank", items);
assert.deepEqual(ordered.map((item) => item.id).slice(0, 2), ["b", "c"]);
assert.equal(ordered.at(-1).id, "a");
clearBank("bank");
assert.deepEqual(arrangeUnseen("bank", items).map((item) => item.id), ["a", "b", "c"]);

assert.equal(familyFor({ id: "gb-life", title: "Life in the UK" }), null);
assert.equal(familyFor({ id: "NG-waec-maths", title: "Mathematics" }), "maths");
assert.equal(familyFor({ id: "acca-fa", title: "Financial Accounting" }), "accounting");

console.log("engine tests passed");
