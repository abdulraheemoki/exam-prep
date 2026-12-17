const KEY = "quire.v1";

function empty() {
  return { attempts: [], missed: {}, seen: {} };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return empty();
    data.attempts = Array.isArray(data.attempts) ? data.attempts : [];
    data.missed = data.missed && typeof data.missed === "object" ? data.missed : {};
    data.seen = data.seen && typeof data.seen === "object" ? data.seen : {};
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
  const existing = attempt.stamp ? data.attempts.findIndex((item) => item.stamp === attempt.stamp) : -1;
  if (existing >= 0) data.attempts[existing] = { ...data.attempts[existing], ...attempt, missedItems: data.attempts[existing].missedItems };
  else data.attempts.unshift(attempt);
  data.attempts = data.attempts.slice(0, 80);
  const bucket = data.missed[attempt.bankId] || [];
  const seen = new Set(bucket.map((item) => item.id));
  const missedItems = existing >= 0 ? [] : attempt.missedItems || [];
  for (const item of missedItems) {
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

export function seenFor(bankId) {
  return loadStore().seen[bankId] || {};
}

export function markSeen(bankId, ids) {
  if (!bankId) return;
  const data = loadStore();
  const bucket = { ...(data.seen[bankId] || {}) };
  const now = Date.now();
  for (const id of ids || []) {
    if (id) bucket[id] = now;
  }
  const trimmed = Object.entries(bucket)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 1500);
  data.seen[bankId] = Object.fromEntries(trimmed);
  save(data);
}

export function arrangeUnseen(bankId, items) {
  const seen = seenFor(bankId);
  const unseen = [];
  const known = [];
  for (const item of items || []) {
    const key = item.variantOf || item.id;
    const at = seen[key] || seen[item.id] || 0;
    if (at) known.push({ item, at });
    else unseen.push(item);
  }
  known.sort((a, b) => a.at - b.at);
  return unseen.concat(known.map((row) => row.item));
}

export function clearBank(bankId) {
  const data = loadStore();
  data.attempts = data.attempts.filter((item) => item.bankId !== bankId);
  delete data.missed[bankId];
  if (data.seen) delete data.seen[bankId];
  save(data);
}

export function clearAll() {
  save(empty());
}
