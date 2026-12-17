import puppeteer from "/tmp/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";

const browser = await puppeteer.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage();
page.setDefaultTimeout(20000);
const problems = [];
function note(ok, message) {
  console.log(`${ok ? "OK" : "FAIL"} ${message}`);
  if (!ok) problems.push(message);
}

await page.goto("http://127.0.0.1:8765/", { waitUntil: "networkidle0" });
const html = await page.content();
const scriptAt = html.indexOf("quire.theme");
const cssAt = html.indexOf("quire.css");
note(scriptAt > 0 && scriptAt < cssAt, "theme script runs before the stylesheet");
note((await page.$("#theme-btn")) !== null, "theme button is in the header");

const before = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
await page.click("#theme-btn");
const afterClick = await page.evaluate(() => ({
  theme: document.documentElement.getAttribute("data-theme"),
  saved: localStorage.getItem("quire.theme"),
  bg: getComputedStyle(document.body).backgroundColor,
  label: document.querySelector("#theme-btn").textContent,
}));
note(afterClick.theme === "dark" || afterClick.theme === "light", `theme is ${afterClick.theme}`);
note(afterClick.saved === afterClick.theme, "choice is stored");
note(afterClick.bg !== before, `background changed from ${before} to ${afterClick.bg}`);
await page.reload({ waitUntil: "networkidle0" });
const kept = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
note(kept === afterClick.theme, `theme survives reload (${kept})`);

async function clickText(text) {
  const clicked = await page.evaluate((needle) => {
    const node = [...document.querySelectorAll("button")].find((button) => button.textContent.includes(needle));
    if (!node) return false;
    node.click();
    return true;
  }, text);
  if (!clicked) throw new Error(`No button containing ${text}`);
  await new Promise((resolve) => setTimeout(resolve, 200));
}

await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "networkidle0" });
await clickText("Education");
await page.type("#country-q", "Nigeria");
await clickText("Nigeria");
await clickText("WAEC");
const bio = await page.evaluate(() => {
  const node = [...document.querySelectorAll("button")].find((button) => button.textContent.includes("Biology"));
  return node ? node.innerText : "";
});
note(/practice items|fresh calculations/i.test(bio), `biology supply line: ${bio.replace(/\s+/g, " ").slice(0, 180)}`);
await clickText("Biology");
await clickText("Use the built-in");
await clickText("Mock");
const mock = await page.evaluate(() => document.body.innerText);
note(mock.includes("Paper 1") && mock.includes("Paper 2"), "WAEC mock names both papers");
note(/50 objective|50 questions/i.test(mock), "WAEC paper 1 is 50 objectives");
await clickText("Start the mock");
await page.waitForSelector(".stem");
const paper = await page.evaluate(() => ({
  sections: document.body.innerText.includes("Paper 1"),
  options: document.querySelectorAll(".opt").length,
}));
note(paper.sections && paper.options === 4, "paper 1 is a four-option question");
await page.evaluate(() => {
  const dots = [...document.querySelectorAll(".dot")];
  dots[50].click();
});
await new Promise((resolve) => setTimeout(resolve, 200));
const theory = await page.evaluate(() => ({
  written: document.body.innerText.includes("Paper 2"),
  box: document.querySelectorAll("textarea").length,
  marks: /\(a\)/.test(document.body.innerText) && /marks/.test(document.body.innerText),
  options: document.querySelectorAll(".opt").length,
}));
note(theory.written && theory.box > 0 && theory.marks && theory.options === 0, "paper 2 is written theory with marks and no options");

await page.click("#home-btn");
await clickText("Citizenship");
await page.type("#country-q", "Kingdom");
await clickText("United Kingdom");
await clickText("Life in the UK");
await clickText("Use the built-in");
await clickText("Mock");
await clickText("Start the mock");
await page.waitForSelector(".opt");
const life = await page.evaluate(() => ({
  questions: document.querySelectorAll(".dot").length,
  options: document.querySelectorAll(".opt").length,
  text: document.body.innerText,
}));
note(life.questions === 24 && life.options === 4 && !life.text.includes("Paper 2"), "Life in the UK mock stays 24 multiple-choice questions");

await browser.close();
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("theme and mock checks passed");
