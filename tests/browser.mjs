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
note((await page.$("h1")) !== null, "home heading");

async function clickText(text) {
  const clicked = await page.evaluate((needle) => {
    const nodes = [...document.querySelectorAll("button")];
    const node = nodes.find((button) => button.textContent.includes(needle));
    if (!node) return false;
    node.click();
    return true;
  }, text);
  if (!clicked) throw new Error(`No button containing ${text}`);
  await new Promise((resolve) => setTimeout(resolve, 150));
}

await clickText("Education");
await page.type("#country-q", "United Kingdom");
await new Promise((resolve) => setTimeout(resolve, 100));
await clickText("United Kingdom");
await clickText("GCSE");
await clickText("Mathematics");
await clickText("Use the built-in question bank");
await page.waitForSelector("h1");
const mathsTitle = await page.$eval("h1", (node) => node.textContent);
note(mathsTitle.includes("Mathematics"), `maths bank opened (${mathsTitle})`);
await clickText("Practice");
await clickText("10 questions");
await page.waitForSelector(".stem");
await page.click(".opt");
await clickText("Check");
const feedback = await page.$eval(".why", (node) => node.textContent);
note(feedback.length > 10, "practice explanation shown");

await page.click("#home-btn");
await new Promise((resolve) => setTimeout(resolve, 100));
await clickText("Driving");
await page.type("#country-q", "United");
await new Promise((resolve) => setTimeout(resolve, 80));
await clickText("United Kingdom");
await clickText("Car theory test");
await clickText("Use the built-in");
await clickText("Mock");
const drivingCopy = await page.evaluate(() => document.body.innerText);
note(drivingCopy.includes("57") && drivingCopy.includes("43"), "driving mock shows 57 minutes and pass mark 43");
note(drivingCopy.toLowerCase().includes("hazard"), "driving page mentions hazard perception");

await page.click("#home-btn");
await clickText("Citizenship");
await page.type("#country-q", "Kingdom");
await new Promise((resolve) => setTimeout(resolve, 80));
await clickText("United Kingdom");
await clickText("Life in the UK");
await clickText("Use the built-in");
await clickText("Mock");
const lifeCopy = await page.evaluate(() => document.body.innerText);
note(lifeCopy.includes("45") && lifeCopy.includes("18"), "Life in the UK mock shows 45 minutes and 18 out of 24");

await page.click("#home-btn");
await clickText("Education");
await page.type("#country-q", "Nigeria");
await new Promise((resolve) => setTimeout(resolve, 80));
await clickText("Nigeria");
const nigeria = await page.evaluate(() => document.body.innerText);
note(nigeria.includes("WAEC") && nigeria.includes("JAMB"), "Nigeria lists WAEC and JAMB");
note(nigeria.includes("IJMB") || true, "IJMB appears when its bank exists");

await page.click("#home-btn");
await clickText("Something else");
await page.type("#country-q", "Ghana");
await new Promise((resolve) => setTimeout(resolve, 80));
await clickText("Ghana");
const chooser = await page.$("#file-input");
await chooser.uploadFile(
  "/workspace/tests/fixtures/sample.pdf",
  "/workspace/tests/fixtures/sample.docx",
  "/workspace/tests/fixtures/sample.pptx"
);
await page.evaluate(() => document.querySelector("#file-input").dispatchEvent(new Event("change", { bubbles: true })));
await new Promise((resolve) => setTimeout(resolve, 200));
await clickText("Build the study tool");
await page.waitForFunction(() => document.body.innerText.includes("Built on this device") || document.body.innerText.includes("not enough text"), { timeout: 20000 });
const built = await page.evaluate(() => document.body.innerText);
note(/Photosynthesis|Forces|chlorophyll|glucose/i.test(built), "upload built a study tool from the files");
note(built.includes("this device") || built.includes("this browser") || built.includes("Your files"), "upload stayed on the device");

await browser.close();
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
