const STOP = new Set(
  "a an the of and or to in on for with from by as at into over after before about than then this that these those it its their his her they them you your we our is are was were be been being not no yes do does did can could should would will just very more most other such only also if when while where which who what how why using use used per via within without between among across".split(
    " "
  )
);

function sentences(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 40);
}

function tokens(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9'+.-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP.has(word));
}

function unique(list) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const key = item.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function firstSentences(text, count) {
  return sentences(text).slice(0, count);
}

export function summarise(doc) {
  const topics = [];
  for (const file of doc.files || []) {
    for (const section of file.sections || []) {
      const points = [];
      for (const block of section.blocks || []) {
        if (block.type === "li" && block.text) points.push(block.text.trim());
        if (block.type === "def" && block.term && block.def) {
          points.push(`${block.term}: ${block.def}`);
        }
        if (block.type === "p" && block.text) {
          points.push(...firstSentences(block.text, 2));
        }
      }
      const clean = unique(points.map((point) => point.replace(/\s+/g, " ").trim())).filter((point) => point.length > 12).slice(0, 6);
      if (!clean.length) continue;
      const heading = section.heading || file.name || "Notes";
      topics.push({ topic: heading.slice(0, 80), points: clean });
    }
  }
  if (topics.length) return topics.slice(0, 14);
  const blob = plainText(doc);
  const ranked = rankSentences(blob, 6);
  if (!ranked.length) return [];
  return [{ topic: "In brief", points: ranked }];
}

function rankSentences(text, count) {
  const lines = sentences(text);
  const freq = new Map();
  for (const line of lines) {
    for (const word of tokens(line)) freq.set(word, (freq.get(word) || 0) + 1);
  }
  return lines
    .map((line) => {
      const words = tokens(line);
      const score = words.reduce((sum, word) => sum + (freq.get(word) || 0), 0) / Math.sqrt(words.length || 1);
      return { line, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((item) => item.line);
}

export function plainText(doc) {
  const parts = [];
  for (const file of doc.files || []) {
    parts.push(file.name || "");
    for (const section of file.sections || []) {
      if (section.heading) parts.push(section.heading);
      for (const block of section.blocks || []) {
        if (block.type === "def") parts.push(`${block.term}: ${block.def}`);
        else parts.push(block.text || "");
      }
    }
  }
  return parts.join("\n");
}

function definitions(doc) {
  const found = [];
  const seen = new Set();
  const add = (term, def) => {
    const cleanTerm = String(term || "").replace(/\s+/g, " ").trim();
    const cleanDef = String(def || "").replace(/\s+/g, " ").trim();
    if (cleanTerm.length < 2 || cleanTerm.length > 80) return;
    if (cleanDef.length < 8 || cleanDef.length > 320) return;
    if (/^(the|this|that|it|note|section|chapter|slide)$/i.test(cleanTerm)) return;
    const key = cleanTerm.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    found.push({ term: cleanTerm, def: cleanDef });
  };
  for (const file of doc.files || []) {
    for (const section of file.sections || []) {
      if (section.heading && section.blocks?.length) {
        const first = section.blocks.find((block) => block.text || block.def);
        if (first?.type === "p") add(section.heading, first.text);
        if (first?.type === "li") add(section.heading, first.text);
      }
      for (const block of section.blocks || []) {
        if (block.type === "def") add(block.term, block.def);
        const text = block.text || "";
        let match = text.match(/^(.{2,70}?)\s*(?::|—|–|-)\s+(.{12,280})$/);
        if (match) add(match[1], match[2]);
        match = text.match(/^(.{2,60}?)\s+(?:means|refers to|is defined as)\s+(.{12,240})/i);
        if (match) add(match[1], match[2]);
        match = text.match(/^([A-Z][^.]{2,50}?)\s+is the\s+(.{12,200})/);
        if (match && !/^(This|That|It|There)$/.test(match[1])) add(match[1], `the ${match[2]}`);
      }
    }
  }
  return found.slice(0, 40);
}

function cardsFrom(defs, guide) {
  const cards = defs.slice(0, 24).map((item, index) => ({
    id: `card-${index + 1}`,
    topic: "Key terms",
    front: item.term,
    back: item.def,
  }));
  if (cards.length >= 8) return cards;
  for (const topic of guide) {
    if (cards.length >= 16) break;
    const point = topic.points[0];
    if (!point) continue;
    cards.push({
      id: `card-${cards.length + 1}`,
      topic: topic.topic,
      front: `What should you remember about ${topic.topic}?`,
      back: point,
    });
  }
  return cards;
}

function detectQuestions(text) {
  const lines = String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const found = [];
  const key = parseAnswerKey(text);
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const numbered = line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,3})[.)]\s+(.+)$/i);
    const stem = numbered ? numbered[2].trim() : "";
    const bare = !numbered && /\?$/.test(line) && line.length < 280 && line.split(/\s+/).length > 3;
    if (!numbered && !bare) {
      index += 1;
      continue;
    }
    if (numbered && stem.length < 8) {
      index += 1;
      continue;
    }
    const options = [];
    let cursor = index + 1;
    while (cursor < lines.length && options.length < 6) {
      const option = lines[cursor].match(/^(?:\(?([A-Ea-e])\)?|[A-Ea-e])[.)]\s+(.+)$/);
      if (!option) break;
      options.push(option[2].trim());
      cursor += 1;
    }
    let answer = null;
    if (cursor < lines.length) {
      const marked = lines[cursor].match(/^(?:answer|ans|correct(?:\s+answer)?|key)\s*[:.)-]\s*\(?([A-E])\)?/i);
      if (marked) {
        answer = marked[1].toUpperCase().charCodeAt(0) - 65;
        cursor += 1;
      }
    }
    if (answer == null && numbered && key[numbered[1]]) {
      answer = key[numbered[1]].charCodeAt(0) - 65;
    }
    const question = (bare ? line : stem).replace(/\s+/g, " ").trim();
    if (options.length >= 2 && question.length > 8) {
      const scored = answer != null && answer >= 0 && answer < options.length;
      found.push({
        topic: "From your file",
        q: question,
        choices: options,
        answer: scored ? answer : 0,
        why: scored
          ? "This question was found in your file, with an answer key."
          : "This question was found in your file. No answer key was attached, so it is not scored.",
        scored,
      });
    }
    index = Math.max(cursor, index + 1);
  }
  return found.slice(0, 40);
}

function parseAnswerKey(text) {
  const map = {};
  const block = String(text || "").match(/(?:answer key|answers)\s*[:\n]([\s\S]{0,2500})/i);
  if (!block) return map;
  const pattern = /(\d{1,3})\s*[.):-]\s*([A-E])/gi;
  let match = pattern.exec(block[1]);
  while (match) {
    map[match[1]] = match[2].toUpperCase();
    match = pattern.exec(block[1]);
  }
  return map;
}

function termQuestions(defs) {
  if (defs.length < 4) return [];
  const questions = [];
  const pool = defs.slice(0, 16);
  for (let index = 0; index < pool.length && questions.length < 12; index += 1) {
    const item = pool[index];
    const distractors = shuffle(pool.filter((other) => other !== item)).slice(0, 3);
    if (distractors.length < 3) continue;
    const choices = shuffle([
      { text: item.def, correct: true },
      ...distractors.map((other) => ({ text: other.def, correct: false })),
    ]);
    questions.push({
      topic: "Key terms",
      q: `Which description matches “${item.term}”?`,
      choices: choices.map((choice) => choice.text),
      answer: choices.findIndex((choice) => choice.correct),
      why: `${item.term}: ${item.def}`,
      scored: true,
    });
  }
  return questions;
}

function clozeQuestions(text, defs) {
  const glossary = new Set(defs.map((item) => item.term.toLowerCase()));
  const salient = tokens(text).filter((word) => word.length >= 6);
  const bank = unique(salient).slice(0, 40);
  const made = [];
  const clozes = [];
  for (const sentence of sentences(text)) {
    if (made.length >= 12 && clozes.length >= 8) break;
    const words = sentence.replace(/[.?!]$/, "").split(/\s+/);
    if (words.length < 10 || words.length > 28) continue;
    let blankAt = -1;
    for (let i = 1; i < words.length; i += 1) {
      const raw = words[i].replace(/[^A-Za-z0-9-]/g, "");
      if (glossary.has(raw.toLowerCase()) || (raw.length >= 7 && !STOP.has(raw.toLowerCase()) && /[A-Za-z]/.test(raw))) {
        blankAt = i;
        if (glossary.has(raw.toLowerCase())) break;
      }
    }
    if (blankAt < 0) continue;
    const answer = words[blankAt].replace(/[^A-Za-z0-9-]/g, "");
    if (answer.length < 4) continue;
    const stemWords = words.slice();
    stemWords[blankAt] = "____";
    const stem = `${stemWords.join(" ")}.`.replace("..", ".");
    const distractors = bank.filter((word) => word.toLowerCase() !== answer.toLowerCase() && Math.abs(word.length - answer.length) <= 5).slice(0, 8);
    if (made.length < 12 && distractors.length >= 3) {
      const picked = shuffle(distractors).slice(0, 3);
      const choices = shuffle([answer, ...picked]);
      made.push({
        topic: "From your notes",
        q: stem,
        choices,
        answer: choices.findIndex((choice) => choice.toLowerCase() === answer.toLowerCase()),
        why: `In your notes: ${sentence}`,
        scored: true,
      });
    } else if (clozes.length < 8) {
      clozes.push({
        type: "cloze",
        topic: "From your notes",
        q: stem,
        answerText: answer,
        why: `In your notes: ${sentence}`,
        scored: true,
      });
    }
  }
  return { made, clozes };
}

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function withIds(questions) {
  return questions.map((question, index) => ({
    ...question,
    id: question.id || `q-${index + 1}`,
    scored: question.scored !== false,
  }));
}

export function buildFromDocument(doc, meta = {}) {
  const text = plainText(doc);
  const guide = summarise(doc);
  const defs = definitions(doc);
  const detected = detectQuestions(text);
  const fromTerms = termQuestions(defs);
  const { made, clozes } = clozeQuestions(text, defs);
  const questions = withIds([...detected, ...fromTerms, ...made, ...clozes]);
  const scorable = questions.filter((question) => question.scored !== false && question.type !== "cloze" && question.choices);
  const mockCount = Math.min(20, scorable.length);
  return {
    id: "upload",
    title: meta.title || "Your notes",
    exam: meta.exam || "",
    about: meta.about || "Built from the files you chose, in this browser.",
    formatNote: "Practice only. Timing is a study setting, not an official paper.",
    notices: [
      "Built on this device from your files. The text was not sent anywhere.",
      "Check anything important against the original file. A generator can miss a heading or misread a scan.",
    ],
    guide,
    cards: cardsFrom(defs, guide).map((card, index) => ({ ...card, id: card.id || `c-${index + 1}` })),
    questions,
    prompts: [],
    mock: {
      count: mockCount,
      minutes: Math.max(8, Math.round(mockCount * 1.2)),
      passPercent: 50,
      note: mockCount < 5 ? "Not enough scored questions for a timed paper. Use practice." : "A short timed paper made from your files.",
    },
    source: "device",
  };
}

export function readableEnough(doc) {
  return plainText(doc).replace(/\s+/g, " ").trim().length >= 80;
}
