import { AI_ENDPOINT } from "./config.js";

const MAX_TEXT = 12000;

export function helperEnabled() {
  return Boolean(AI_ENDPOINT && String(AI_ENDPOINT).trim());
}

async function post(body) {
  if (!helperEnabled()) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 22000);
  try {
    const response = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || data.error) return null;
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function cleanQuestions(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((item) => item && item.q && Array.isArray(item.choices) && item.choices.length >= 2)
    .map((item, index) => ({
      id: `ai-${index + 1}`,
      topic: String(item.topic || "From your notes").slice(0, 80),
      q: String(item.q).slice(0, 600),
      choices: item.choices.slice(0, 6).map((choice) => String(choice).slice(0, 240)),
      answer: Number.isInteger(item.answer) ? item.answer : 0,
      why: String(item.why || item.explanation || "").slice(0, 500),
      scored: true,
    }))
    .filter((item) => item.answer >= 0 && item.answer < item.choices.length && item.why);
}

export async function draftFromNotes(text, context) {
  const data = await post({
    task: "study",
    text: String(text || "").slice(0, MAX_TEXT),
    context: context || {},
  });
  if (!data) return null;
  const summaries = Array.isArray(data.summaries) ? data.summaries : [];
  const flashcards = Array.isArray(data.flashcards) ? data.flashcards : [];
  const questions = cleanQuestions(data.questions);
  if (!summaries.length && !flashcards.length && questions.length < 3) return null;
  return {
    summaries: summaries
      .filter((item) => item && item.topic && Array.isArray(item.points))
      .slice(0, 12)
      .map((item) => ({
        topic: String(item.topic).slice(0, 80),
        points: item.points.map((point) => String(point).slice(0, 280)).filter(Boolean).slice(0, 6),
      }))
      .filter((item) => item.points.length),
    flashcards: flashcards
      .filter((item) => item && item.front && item.back)
      .slice(0, 24)
      .map((item, index) => ({
        id: `ai-card-${index + 1}`,
        topic: String(item.topic || "Notes").slice(0, 80),
        front: String(item.front).slice(0, 240),
        back: String(item.back).slice(0, 400),
      })),
    questions,
  };
}

export async function feedbackOnWriting(text, task) {
  const data = await post({
    task: "feedback",
    text: String(text || "").slice(0, 6000),
    context: {
      skill: task.skill,
      prompt: task.prompt,
      checklist: task.checklist,
    },
  });
  if (!data || !Array.isArray(data.strengths) || !Array.isArray(data.improvements)) return null;
  return {
    strengths: data.strengths.map((item) => String(item)).slice(0, 5),
    improvements: data.improvements.map((item) => String(item)).slice(0, 5),
    note: "Practice feedback only. It is not an official score.",
  };
}
