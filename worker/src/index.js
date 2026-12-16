const MEMORY = { day: new Map(), hour: new Map(), ipDay: new Map() };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "no-store",
    },
  });
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function hourKey() {
  return new Date().toISOString().slice(0, 13);
}

async function token(ip, bucket) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${ip}|${bucket}|quire`));
  return [...new Uint8Array(digest)].slice(0, 8).map((part) => part.toString(16).padStart(2, "0")).join("");
}

async function readCount(env, key) {
  if (env.LIMITS) {
    const value = await env.LIMITS.get(key);
    return Number(value || 0);
  }
  return MEMORY[key.startsWith("day") ? "day" : key.startsWith("hour") ? "hour" : "ipDay"].get(key) || 0;
}

async function writeCount(env, key, value, ttl) {
  if (env.LIMITS) {
    await env.LIMITS.put(key, String(value), { expirationTtl: ttl });
    return;
  }
  const bucket = key.startsWith("day") ? MEMORY.day : key.startsWith("hour") ? MEMORY.hour : MEMORY.ipDay;
  bucket.set(key, value);
}

async function allow(env, ip) {
  const dailyCap = Number(env.DAILY_CAP || 40);
  const hourlyCap = Number(env.IP_HOURLY_CAP || 5);
  const ipDailyCap = Number(env.IP_DAILY_CAP || 12);
  const day = todayKey();
  const hour = hourKey();
  const ipHash = await token(ip, day);
  const dayKey = `day:${day}`;
  const hourKeyName = `hour:${ipHash}:${hour}`;
  const ipDayKey = `ipday:${ipHash}:${day}`;
  const [dayCount, hourCount, ipDayCount] = await Promise.all([
    readCount(env, dayKey),
    readCount(env, hourKeyName),
    readCount(env, ipDayKey),
  ]);
  if (dayCount >= dailyCap) return { ok: false, reason: "daily" };
  if (hourCount >= hourlyCap) return { ok: false, reason: "hourly" };
  if (ipDayCount >= ipDailyCap) return { ok: false, reason: "ip-daily" };
  await Promise.all([
    writeCount(env, dayKey, dayCount + 1, 172800),
    writeCount(env, hourKeyName, hourCount + 1, 7200),
    writeCount(env, ipDayKey, ipDayCount + 1, 172800),
  ]);
  return { ok: true };
}

function studyPrompt(text, context) {
  return `You turn a student's own notes into revision material.
Use ONLY facts that appear in the notes. If the notes do not support a point, leave it out.
Return JSON with this shape and nothing else:
{"summaries":[{"topic":"","points":["",""]}],"flashcards":[{"front":"","back":""}],"questions":[{"topic":"","q":"","choices":["","","",""],"answer":0,"why":""}]}
Make 4 to 8 summary topics, up to 12 flashcards, and 8 to 12 multiple-choice questions with exactly 4 choices. answer is the index of the correct choice. why is one or two sentences.
Context: ${JSON.stringify(context || {}).slice(0, 500)}
NOTES:
${text}`;
}

function feedbackPrompt(text, context) {
  return `You are helping a student practise an English exam task. This is practice feedback, not an official score.
Do not invent a band score. Comment on the student's answer against the checklist.
Return JSON only:
{"strengths":["",""],"improvements":["",""]}
Checklist: ${JSON.stringify(context?.checklist || []).slice(0, 800)}
Task: ${String(context?.prompt || "").slice(0, 800)}
STUDENT ANSWER:
${text}`;
}

function parseModelJson(raw) {
  const text = String(raw || "").trim();
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end < start) throw new Error("no json");
  return JSON.parse(text.slice(start, end + 1));
}

function validStudy(data) {
  if (!data || typeof data !== "object") return false;
  const questions = Array.isArray(data.questions) ? data.questions : [];
  const good = questions.filter((item) => item && item.q && Array.isArray(item.choices) && item.choices.length >= 4 && Number.isInteger(item.answer));
  return good.length >= 3 || (Array.isArray(data.summaries) && data.summaries.length > 0);
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return json({ ok: true });
    if (request.method === "GET") return json({ ok: true, service: "quire-helper" });
    if (request.method !== "POST") return json({ error: "POST only" }, 405);
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Expected JSON" }, 400);
    }
    if (body.file || body.bytes || body.base64) return json({ error: "Text only" }, 400);
    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (text.length < 40) return json({ error: "Send the extracted text." }, 400);
    if (text.length > 20000) return json({ error: "Text is too long." }, 413);
    if (text.startsWith("%PDF") || text.startsWith("PK")) return json({ error: "Text only" }, 400);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const slot = await allow(env, ip);
    if (!slot.ok) return json({ error: "limit", reason: slot.reason }, 429);
    if (!env.GEMINI_API_KEY) return json({ error: "not configured" }, 503);
    const task = body.task === "feedback" ? "feedback" : "study";
    const prompt = task === "feedback" ? feedbackPrompt(text.slice(0, 6000), body.context) : studyPrompt(text.slice(0, 12000), body.context);
    const model = env.MODEL || "gemini-3.5-flash-lite";
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, responseMimeType: "application/json" },
        }),
      });
      if (!response.ok) return json({ error: "upstream" }, 502);
      const payload = await response.json();
      const raw = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n") || "";
      const data = parseModelJson(raw);
      if (task === "study" && !validStudy(data)) return json({ error: "bad shape" }, 502);
      if (task === "feedback" && (!Array.isArray(data.strengths) || !Array.isArray(data.improvements))) return json({ error: "bad shape" }, 502);
      return json(data);
    } catch {
      return json({ error: "upstream" }, 502);
    }
  },
};
