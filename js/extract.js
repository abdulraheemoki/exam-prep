const PDF_JS = "./vendor/pdf.min.js";
const PDF_WORKER = "./vendor/pdf.worker.min.js";
const JSZIP = "./vendor/jszip.min.js";
const MAMMOTH = "./vendor/mammoth.browser.min.js";

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-src="${src}"]`);
    if (existing) {
      if (existing.dataset.ready === "yes") resolve();
      else existing.addEventListener("load", () => resolve(), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.dataset.src = src;
    script.onload = () => {
      script.dataset.ready = "yes";
      resolve();
    };
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.appendChild(script);
  });
}

function textOf(node) {
  return (node.textContent || "").replace(/\s+/g, " ").trim();
}

function section(heading, blocks, level = 2) {
  return { heading: heading || "", level, blocks: blocks.filter((block) => block.text || block.term) };
}

export async function extractFiles(fileList, onStatus) {
  const files = [];
  const errors = [];
  const list = [...fileList];
  for (let index = 0; index < list.length; index += 1) {
    const file = list[index];
    onStatus?.(`Reading ${index + 1} of ${list.length}: ${file.name}`);
    try {
      const parsed = await extractFile(file);
      if (parsed) files.push(parsed);
      else errors.push(`${file.name}: no text found. If this is a scan or a photo, Quire cannot read it.`);
    } catch (error) {
      errors.push(`${file.name}: ${error.message || "could not be read"}`);
    }
  }
  return { files, errors };
}

async function extractFile(file) {
  const name = file.name || "notes";
  const lower = name.toLowerCase();
  if (lower.endsWith(".txt") || lower.endsWith(".md") || lower.endsWith(".text") || file.type.startsWith("text/")) {
    return { name, sections: textToSections(await file.text()) };
  }
  if (lower.endsWith(".pdf")) return { name, sections: await pdfSections(await file.arrayBuffer()) };
  if (lower.endsWith(".docx")) return { name, sections: await docxSections(await file.arrayBuffer()) };
  if (lower.endsWith(".pptx")) return { name, sections: await pptxSections(await file.arrayBuffer()) };
  if (lower.endsWith(".doc") || lower.endsWith(".ppt")) {
    throw new Error("save it as DOCX or PPTX and try again");
  }
  throw new Error("use a PDF, PPTX, DOCX, or TXT file");
}

function textToSections(raw) {
  const lines = String(raw || "").replace(/\r/g, "").split("\n");
  const sections = [];
  let current = section("Overview", [], 1);
  const push = () => {
    if (current.blocks.length || current.heading !== "Overview") sections.push(current);
  };
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const markdown = trimmed.match(/^(#{1,3})\s+(.+)/);
    const shout = trimmed.length < 70 && trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed) && trimmed.split(/\s+/).length < 8;
    if (markdown || shout) {
      push();
      current = section(markdown ? markdown[2] : titleCase(trimmed), [], markdown ? markdown[1].length : 2);
      continue;
    }
    if (/^[-*•]\s+/.test(trimmed)) {
      current.blocks.push({ type: "li", text: trimmed.replace(/^[-*•]\s+/, "") });
      continue;
    }
    const def = trimmed.match(/^(.{2,60}?)\s*(?::|—|–)\s+(.{8,})$/);
    if (def) current.blocks.push({ type: "def", term: def[1], def: def[2], text: trimmed });
    else current.blocks.push({ type: "p", text: trimmed });
  }
  push();
  return sections.length ? sections : [section("Notes", [{ type: "p", text: raw.slice(0, 8000) }])];
}

function titleCase(value) {
  return value
    .toLowerCase()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

async function pdfSections(buffer) {
  await loadScript(PDF_JS);
  const pdfjsLib = window.pdfjsLib;
  if (!pdfjsLib) throw new Error("PDF reader failed to start");
  pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER;
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const sections = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const lines = groupPdfLines(content.items || []);
    if (!lines.length) continue;
    const heights = lines.map((line) => line.height).sort((a, b) => a - b);
    const median = heights[Math.floor(heights.length / 2)] || 12;
    let current = section(`Page ${pageNumber}`, [], 2);
    for (const line of lines) {
      const text = line.text.trim();
      if (!text) continue;
      const heading = line.height >= median * 1.28 && text.length < 80 && text.split(/\s+/).length < 12;
      if (heading) {
        if (current.blocks.length) sections.push(current);
        current = section(text, [], 2);
      } else if (/^[-•]\s+/.test(text)) {
        current.blocks.push({ type: "li", text: text.replace(/^[-•]\s+/, "") });
      } else {
        current.blocks.push({ type: "p", text });
      }
    }
    if (current.blocks.length || current.heading) sections.push(current);
  }
  if (!sections.length) throw new Error("no selectable text in this PDF");
  return sections;
}

function groupPdfLines(items) {
  const rows = [];
  for (const item of items) {
    const text = (item.str || "").trim();
    if (!text) continue;
    const x = item.transform?.[4] || 0;
    const y = item.transform?.[5] || 0;
    const height = item.height || item.transform?.[0] || 10;
    const row = rows.find((candidate) => Math.abs(candidate.y - y) < 3);
    if (row) {
      row.parts.push({ x, text });
      row.height = Math.max(row.height, height);
    } else {
      rows.push({ y, height, parts: [{ x, text }] });
    }
  }
  return rows
    .sort((a, b) => b.y - a.y)
    .map((row) => ({
      height: row.height,
      text: row.parts
        .sort((a, b) => a.x - b.x)
        .map((part) => part.text)
        .join(" ")
        .replace(/\s+/g, " "),
    }));
}

async function docxSections(buffer) {
  await loadScript(MAMMOTH);
  if (!window.mammoth) throw new Error("Word reader failed to start");
  const result = await window.mammoth.convertToHtml({ arrayBuffer: buffer });
  const html = result.value || "";
  if (!html.trim()) throw new Error("no text in this document");
  const holder = document.createElement("div");
  holder.innerHTML = html;
  const sections = [];
  let current = section("Overview", [], 1);
  const push = () => {
    if (current.blocks.length) sections.push(current);
  };
  for (const node of holder.children) {
    const tag = node.tagName;
    if (/^H[1-3]$/.test(tag)) {
      push();
      current = section(textOf(node), [], Number(tag[1]));
      continue;
    }
    if (tag === "UL" || tag === "OL") {
      for (const item of node.querySelectorAll("li")) {
        current.blocks.push({ type: "li", text: textOf(item) });
      }
      continue;
    }
    if (tag === "TABLE") {
      for (const row of node.querySelectorAll("tr")) {
        const cells = [...row.children].map((cell) => textOf(cell)).filter(Boolean);
        if (cells.length === 2) current.blocks.push({ type: "def", term: cells[0], def: cells[1], text: `${cells[0]}: ${cells[1]}` });
        else if (cells.length) current.blocks.push({ type: "p", text: cells.join(" — ") });
      }
      continue;
    }
    const text = textOf(node);
    if (!text) continue;
    const strong = node.querySelector?.("strong");
    if (strong && text.startsWith(textOf(strong))) {
      const term = textOf(strong);
      const rest = text.slice(term.length).replace(/^[\s:—–-]+/, "");
      if (rest.length > 8) {
        current.blocks.push({ type: "def", term, def: rest, text });
        continue;
      }
    }
    current.blocks.push({ type: "p", text });
  }
  push();
  return sections.length ? sections : [section("Document", [{ type: "p", text: holder.textContent || "" }])];
}

async function pptxSections(buffer) {
  await loadScript(JSZIP);
  if (!window.JSZip) throw new Error("PowerPoint reader failed to start");
  const zip = await window.JSZip.loadAsync(buffer);
  const names = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => slideNumber(a) - slideNumber(b));
  if (!names.length) throw new Error("no slides found");
  const sections = [];
  for (const name of names) {
    const xml = await zip.files[name].async("string");
    const parsed = new DOMParser().parseFromString(xml, "application/xml");
    const number = slideNumber(name);
    let title = "";
    const blocks = [];
    const shapes = [...parsed.getElementsByTagName("*")].filter((node) => node.localName === "sp");
    for (const shape of shapes) {
      const placeholder = [...shape.getElementsByTagName("*")].find((node) => node.localName === "ph");
      const kind = placeholder?.getAttribute("type") || "";
      const paragraphs = paragraphText(shape);
      if (!paragraphs.length) continue;
      if (!title && (kind === "title" || kind === "ctrTitle")) {
        title = paragraphs[0];
        paragraphs.slice(1).forEach((line) => blocks.push({ type: "p", text: line }));
      } else if (kind === "subTitle" && paragraphs[0]) {
        blocks.push({ type: "p", text: paragraphs[0] });
      } else {
        paragraphs.forEach((line, lineIndex) => {
          blocks.push({ type: lineIndex === 0 && kind === "title" ? "p" : "li", text: line });
        });
      }
    }
    const notesName = `ppt/notesSlides/notesSlide${number}.xml`;
    if (zip.files[notesName]) {
      const notesXml = await zip.files[notesName].async("string");
      const notes = new DOMParser().parseFromString(notesXml, "application/xml");
      const noteText = paragraphText(notes).filter((line) => line.length > 20);
      noteText.forEach((line) => blocks.push({ type: "p", text: line }));
    }
    if (!title) title = blocks[0]?.text || `Slide ${number}`;
    const body = title === blocks[0]?.text ? blocks.slice(1) : blocks;
    sections.push(section(title, body.length ? body : [{ type: "p", text: title }], 2));
  }
  return sections;
}

function paragraphText(root) {
  const paragraphs = [...root.getElementsByTagName("*")].filter((node) => node.localName === "p");
  return paragraphs
    .map((paragraph) =>
      [...paragraph.getElementsByTagName("*")]
        .filter((node) => node.localName === "t")
        .map((node) => node.textContent || "")
        .join("")
        .replace(/\s+/g, " ")
        .trim()
    )
    .filter(Boolean);
}

function slideNumber(name) {
  const match = name.match(/(\d+)\.xml$/);
  return match ? Number(match[1]) : 0;
}
