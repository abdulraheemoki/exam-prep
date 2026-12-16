import assert from "node:assert/strict";
import test from "node:test";
import { buildFromDocument, summarise } from "../js/generate.js";

const doc = {
  files: [
    {
      name: "cells.txt",
      sections: [
        {
          heading: "Cell structure",
          level: 2,
          blocks: [
            { type: "p", text: "The cell membrane controls what enters and leaves the cell." },
            { type: "def", term: "Mitochondrion", def: "The organelle that releases energy from glucose during respiration." },
            { type: "def", term: "Nucleus", def: "The organelle that contains the genetic material." },
            { type: "def", term: "Ribosome", def: "The organelle where proteins are assembled." },
            { type: "def", term: "Chloroplast", def: "The organelle that absorbs light for photosynthesis in plants." },
            { type: "li", text: "Animal cells do not have a cell wall." },
            { type: "li", text: "Plant cells usually have a permanent vacuole." },
          ],
        },
      ],
    },
  ],
};

const pasted = {
  files: [
    {
      name: "quiz.txt",
      sections: [
        {
          heading: "Quiz",
          blocks: [
            {
              type: "p",
              text: "1. Which gas do plants take in for photosynthesis?\nA. Oxygen\nB. Carbon dioxide\nC. Nitrogen\nD. Helium\nAnswer: B\n\n2. Which of these is a mammal?\nA. Frog\nB. Trout\nC. Rabbit\nD. Sparrow",
            },
          ],
        },
      ],
    },
  ],
};

test("summaries keep headings and definitions", () => {
  const guide = summarise(doc);
  assert.ok(guide.some((topic) => topic.topic === "Cell structure"));
  assert.ok(guide[0].points.some((point) => point.includes("Mitochondrion")));
});

test("a notes file becomes terms, questions and a short mock", () => {
  const pack = buildFromDocument(doc, { title: "Cells", exam: "Biology" });
  assert.equal(pack.source, "device");
  assert.ok(pack.cards.some((card) => card.front === "Mitochondrion"));
  assert.ok(pack.questions.some((question) => question.q.includes("Mitochondrion")));
  assert.ok(pack.questions.filter((question) => question.scored).length >= 4);
  assert.equal(pack.mock.count >= 4, true);
});

test("past questions and an answer key are detected", () => {
  const pack = buildFromDocument(pasted, { title: "Quiz" });
  const found = pack.questions.filter((question) => question.topic === "From your file");
  assert.equal(found.length, 2);
  const keyed = found.find((question) => question.q.includes("photosynthesis"));
  assert.equal(keyed.scored, true);
  assert.equal(keyed.choices[keyed.answer], "Carbon dioxide");
  const open = found.find((question) => question.q.includes("mammal"));
  assert.equal(open.scored, false);
});
