const KEY = "quire.v1";

function empty() {
  return { attempts: [], missed: {} };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return empty();
    data.attempts = Array.isArray(data.attempts) ? data.attempts : [];
    data.missed = data.missed && typeof data.missed === "object" ? data.missed : {};
    return data;
  } catch {
    return empty();
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function recordAttempt(attempt) {
  const data = loadStore();
  data.attempts.unshift(attempt);
  data.attempts = data.attempts.slice(0, 80);
  const bucket = data.missed[attempt.bankId] || [];
  const seen = new Set(bucket.map((item) => item.id));
  for (const item of attempt.missedItems || []) {
    if (!item || seen.has(item.id)) continue;
    bucket.push(item);
    seen.add(item.id);
  }
  data.missed[attempt.bankId] = bucket.slice(-40);
  save(data);
  return data;
}

export function attemptsFor(bankId) {
  return loadStore().attempts.filter((item) => item.bankId === bankId);
}

export function missedFor(bankId) {
  return loadStore().missed[bankId] || [];
}

export function weakTopics(bankId) {
  const totals = new Map();
  for (const attempt of attemptsFor(bankId)) {
    for (const [topic, stat] of Object.entries(attempt.byTopic || {})) {
      const row = totals.get(topic) || { topic, correct: 0, total: 0 };
      row.correct += stat.correct || 0;
      row.total += stat.total || 0;
      totals.set(topic, row);
    }
  }
  return [...totals.values()]
    .filter((row) => row.total >= 2 && row.correct / row.total < 0.7)
    .sort((a, b) => a.correct / a.total - b.correct / b.total);
}

export function clearBank(bankId) {
  const data = loadStore();
  data.attempts = data.attempts.filter((item) => item.bankId !== bankId);
  delete data.missed[bankId];
  save(data);
}

export function clearAll() {
  save(empty());
}
