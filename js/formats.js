import { VARIANT_COUNT } from "./variants.js";
import { GENERATOR_ESTIMATE, familyFor } from "./generators.js";

function mcq(name, count, minutes, extra = {}) {
  return { name, kind: "mcq", count, minutes, ...extra };
}

function written(name, count, minutes) {
  return { name, kind: "written", count, minutes };
}

const MIXED_SCHOOL = /-(waec|neco|nabteb|bece|wassce|csec|kcse|nsc|cbse|spm|bgcse|olevel|o-level|ssc|hsc|hssc|junior|csee|acsee|uce|uace|msce|stpm|cape|high-school|secondary|senior|certificate|leaving|grade12|see|euee|tawjihi|thanaweya|ncea)-/;
const WRITTEN_SCHOOL = /-(gcse|alevel|a-level|national-5|higher|ijmb|jupeb|btec|abitur|bac|bachillerato|vwo)-/;
const WRITTEN_PROFESSIONAL = /^(acca-sbl|acca-sbr|acca-afm|acca-apm|acca-aaa|cima-e3|cima-p3|cima-f3|icaew-bst|icaew-cr|icaew-sbm|ican-prep|ican-sfm|cim-|cipd)/;
const OBJECTIVE = /^(cfa-|sat-|act-|gmat-|gre-quant|gre-verbal|mcat-|ucat-|dat-|bmat-|lsat-|gre-subject|comptia|security-|aws-|ccna|az900|prince2|capm|pmp-|nclex|plab|ukmla|gphc|usmle|mdcn|pcn|acca-|cima-|icaew-|aat-|ican-|cpa-|ielts-|toefl-|pte-|duolingo-|b2-|c1-)/;

export function examStyle(pack) {
  const id = String(pack.id || "").toLowerCase();
  const title = String(pack.title || "");
  const exam = pack.exam || "This exam";
  if (id === "gb-life") {
    return {
      mode: "mcq",
      formatNote: "Life in the UK: 24 multiple-choice questions, 45 minutes, pass mark 18 out of 24 (75%). Some official items ask for two answers or true/false. This paper uses one correct answer.",
      papers: [mcq("Multiple choice", 24, 45, { passCount: 18, passOutOf: 24 })],
    };
  }
  if (id === "gb-driving" || id.startsWith("drv-")) {
    return {
      mode: "mcq",
      formatNote: id === "gb-driving"
        ? "UK car theory, multiple choice: 50 questions, 57 minutes, pass mark 43 out of 50. The real test also has a short video case study and a separate hazard-perception test. Quire has neither."
        : "Multiple-choice theory practice. Local handbooks set the real timing and pass mark. This is not an official bank.",
      papers: id === "gb-driving"
        ? [mcq("Multiple choice", 50, 57, { passCount: 43, passOutOf: 50 })]
        : [mcq("Multiple choice", 16, 20)],
    };
  }
  if (id.startsWith("civ-")) {
    return {
      mode: "mcq",
      formatNote: "Multiple-choice practice on public institutions. Many countries have no single published pass mark. This is not an official paper.",
      papers: [mcq("Multiple choice", 16, 20)],
    };
  }
  if (/-jamb-|-post-utme-/.test(id)) {
    return {
      mode: "mcq",
      formatNote: "JAMB UTME is a computer-based test with four options and one correct answer. A full sitting is Use of English plus three subjects, in two hours. This mock is one subject, objective only. Post-UTME papers vary by university and are practised here as objective items.",
      papers: [mcq("Objective paper", 40, 26)],
    };
  }
  if (/speak/.test(id)) {
    return {
      mode: "prompt",
      formatNote: "Speaking is practised aloud against a timer, with a checklist and an example. There is no recording and no examiner. It is not turned into multiple choice.",
      papers: [],
    };
  }
  if (/write|gre-aw|gmat-aw/.test(id)) {
    return {
      mode: "written",
      formatNote: "This part is written. You type the answer. It is not multiple choice. After you submit, you get an original model answer and a point-by-point marking guide.",
      papers: [written("Writing", Math.max(1, (pack.prompts || []).length ? Math.min(2, pack.prompts.length) : 1), pack.mock?.minutes || 40)],
    };
  }
  if (WRITTEN_PROFESSIONAL.test(id)) {
    const cipd = id.startsWith("cipd");
    return {
      mode: "written",
      formatNote: cipd
        ? "CIPD assessment is a written brief with marked points. This mock is structured writing, not multiple choice."
        : `${exam} ${title}: this paper is written. You answer structured requirements and the marks are shown on each part. Objective tests in the same qualification, where they exist, are separate papers.`,
      papers: [written("Written requirements", 3, 60)],
    };
  }
  if (id.startsWith("sqe1")) {
    return {
      mode: "mixed",
      formatNote: "SQE1 FLK is a long single-best-answer paper. SQE2 is written and oral skills. This mock has a short objective section and two written tasks. It is not the length of the real SQE.",
      papers: [mcq("FLK-style objective items", 18, 25), written("Written skills task", 2, 40)],
    };
  }
  if (id.startsWith("uni-")) {
    return {
      mode: "written",
      formatNote: `${title || "This module"} is examined in writing. The mock is structured questions with marks. It is not a multiple-choice paper. Short retrieval items stay in Practice.`,
      papers: [written("Written paper", 4, 60)],
    };
  }
  if (WRITTEN_SCHOOL.test(id)) {
    return {
      mode: "written",
      formatNote: `${exam} ${title}: the real papers are written, with structured parts and mark allocations. This mock is that written paper. It is not converted into multiple choice.`,
      papers: [written("Theory paper", 4, 75)],
    };
  }
  if (MIXED_SCHOOL.test(id)) {
    const named = /waec/.test(id) && /biolog/.test(id)
      ? "WAEC Biology: Paper 1 – 50 objective questions. Paper 2 – essay and structured theory. You answer a compulsory item and a set number of others; this mock sets four theory questions."
      : `${exam} ${title}: Paper 1 is objective questions. Paper 2 is structured theory, with parts such as (a), (b) and (c) and marks on each part. The theory paper stays written.`;
    return {
      mode: "mixed",
      formatNote: named,
      papers: [mcq("Paper 1 · Objectives", 50, 50), written("Paper 2 · Theory", 4, 90)],
    };
  }
  if (OBJECTIVE.test(id)) {
    const count = pack.mock?.count || 20;
    const minutes = pack.mock?.minutes || 30;
    return {
      mode: "mcq",
      formatNote: pack.formatNote || pack.mock?.note || `${title}: objective items, in the usual shape of this test. Where the real paper is longer, this mock is a shorter section of the same type.`,
      papers: [mcq("Objective section", count > 0 ? count : 20, minutes, { passPercent: pack.mock?.passPercent, passCount: pack.mock?.passCount, passOutOf: pack.mock?.passOutOf })],
    };
  }
  const fixed = (pack.questions || []).filter((item) => item.choices).length;
  if (!fixed && (pack.prompts || []).length) {
    return {
      mode: "written",
      formatNote: pack.formatNote || "This task is written. A model answer and a marking guide appear after you submit.",
      papers: [written("Written response", Math.min(2, pack.prompts.length), pack.mock?.minutes || 30)],
    };
  }
  return {
    mode: "mcq",
    formatNote: pack.formatNote || pack.mock?.note || "A timed objective practice. Written work, where this exam has it, is labelled as such on its own paper.",
    papers: [mcq("Objective items", Math.min(pack.mock?.count || 20, Math.max(fixed, 1)), pack.mock?.minutes || 25, { passPercent: pack.mock?.passPercent })],
  };
}

export function supplyFromCatalog(subject) {
  const count = Number(subject?.count) || 0;
  return supplySummary({
    id: subject?.bank || "",
    title: subject?.name || "",
    questions: Array.from({ length: count }, () => ({ choices: ["a"] })),
  });
}

export function supplySummary(pack) {
  const fixed = (pack.questions || []).filter((item) => item.choices).length;
  const worded = fixed * VARIANT_COUNT;
  const family = familyFor(pack);
  if (family) {
    const fresh = GENERATOR_ESTIMATE[family] || 2000;
    const kind = family === "english" ? "fresh language items" : "fresh calculations";
    return {
      family,
      estimate: fresh + worded,
      label: `About ${fresh.toLocaleString()} ${kind}, plus ${worded.toLocaleString()} worded items`,
    };
  }
  return {
    family: null,
    estimate: worded,
    label: `About ${worded.toLocaleString()} practice items`,
  };
}
