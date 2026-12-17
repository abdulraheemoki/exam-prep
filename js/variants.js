const LEADS = [
  "",
  "Choose the best answer. ",
  "Select one answer. ",
  "A practice item. ",
  "During revision, answer this. ",
  "On a timed paper: ",
  "A candidate is asked: ",
  "In this drill: ",
];

export const VARIANT_COUNT = LEADS.length;

export function expandQuestion(item) {
  if (!item || item.type === "written" || item.generated || !item.choices) return [item];
  const stem = String(item.q || "").replace(/\s+/g, " ").trim();
  const rewritten = stem.replace(/^Which of the following/i, "Which of these");
  const stems = LEADS.map((lead) => `${lead}${stem}`.replace(/\s+/g, " ").trim());
  if (rewritten !== stem) stems.push(`Which of these${rewritten.slice("Which of these".length)}`);
  return stems
    .filter((q, index, list) => q && list.indexOf(q) === index)
    .map((q, index) => ({
      ...item,
      q,
      id: index === 0 ? item.id : `${item.id}~v${index}`,
      variantOf: item.id,
    }));
}

export function expandPool(questions) {
  const pool = [];
  for (const item of questions || []) pool.push(...expandQuestion(item));
  return pool;
}
