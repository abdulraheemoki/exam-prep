# Quire

Free exam practice. Pick what you are sitting, or build a study tool from files already on your computer. No account, no fee, no past papers copied from an exam board.

The site is static. GitHub Pages serves it at `https://abdulraheemoki.github.io/exam-prep/`.

## What a visitor can do

1. Choose education, a driving theory test, a citizenship test, a professional qualification, an admissions or language test, or something that is not listed.
2. Choose a country. The list is searchable.
3. Choose the exam and the subject. University degrees list common modules, including the sciences. Nigeria includes WAEC, NECO, JAMB, BECE, and, where the banks have been built, IJMB, JUPEB and NABTEB.
4. Either use the built-in bank or upload PDF, PowerPoint, Word or text files. Several files are fine. They are read in the browser.
5. Revise from a topic guide, flip cards, a practice quiz with explanations, and a timed mock. Scores, weak topics and questions already seen stay in `localStorage` on that device. Progress has a reset for that paper.
6. Switch light and dark from the header. The first visit follows the device. The choice is remembered.
7. Save a single HTML file to keep.

The catalogue lists about 15,800 fixed questions across 900 banks. Each fixed item is also offered in eight stem variants, about 126,000 worded items. Numeric subjects add a fresh calculation on every attempt: mathematics, physics, chemistry, accounting and finance, statistics, economics, and quantitative papers. English and the language-test reading and grammar papers add fresh language items. The subject screen shows that larger figure, not only the size of the fixed bank.

A mock follows the paper it is standing in for. Objective papers stay multiple choice. Life in the UK is 24 questions, 45 minutes, pass mark 18. The UK car theory paper is 50 questions, 57 minutes, pass mark 43, and it says the hazard-perception clips are not included. JAMB UTME, CFA, SAT and the other objective tests stay objective. WAEC, NECO, NABTEB and BECE open as Paper 1 objectives and Paper 2 written theory. GCSE, A-level, IJMB, JUPEB and university modules are written papers. ACCA Strategic Professional, the CIMA strategic case papers, CIPD and the other written professional papers are written too. SQE1 practice adds a short written skills task beside the objective items. IELTS, TOEFL and the other writing tasks are typed. Speaking stays spoken, with a timer and a checklist.

A written answer is marked on this computer. After you submit, Quire shows an original model answer and a point-by-point guide. It highlights points your words appear to cover and suggests a score. You tick or untick points to confirm the final mark. Nothing is sent away unless the optional helper is switched on.

Each new practice or mock shuffles the questions and the options, prefers items you have not seen, and after that uses the ones you saw longest ago. Generated items use new values.

Writing and speaking tasks, on the language tests, have a timer, a checklist and an example answer. If the optional helper in `js/config.js` is switched on, a candidate can also ask for practice feedback. With it left as an empty string, nothing is sent anywhere.

Built-in questions are original. They are not WAEC, NECO, JAMB, IJMB, JUPEB, NABTEB, GCSE, A-level, DVSA or Life in the UK papers.

## Add a country, an exam or a question

Question banks are one JSON file per subject, in `data/banks/`, loaded only when that subject is opened. The catalogue is `data/catalog.json`. Both are generated.

1. Add original questions to a pool in `tools/pools/`. Each item has `tags`, `topic`, `q`, `choices` (four is usual), `answer` as a 0-based index, and `why`. A writing task can use a `prompt` object instead of choices: `skill`, `prompt`, `minutes`, `minWords`, `checklist`, `model`.
2. Point a subject at those tags in `tools/build.mjs`. A subject needs a `subjectId`, a title, the tags, and how many questions to draw. Countries and their school exams are listed in the same file. Shared degrees, professional papers and admissions tests are the arrays near the bottom.
3. Run `node tools/build.mjs`. It rewrites `data/catalog.json`, `data/banks/` and `data/counts.json`. A subject with fewer than the minimum questions is left out, and the script prints the gap.
4. Push `main`. The workflow in `.github/workflows/pages.yml` publishes the site to the `gh-pages` branch, which is the Pages source. `data/counts.json` includes a `runtime` block: fixed questions, stem variants, generator coverage and how many banks are multiple choice, written, mixed or speaking.

To add a country, add one row to `COUNTRIES` in `tools/world.mjs` (name, capital, system, driving side, and the other public facts the generator uses), then add its school exams in `localExams` inside `tools/build.mjs`.

You can also edit a bank JSON by hand. The next build overwrites it, so put lasting changes in the pools.

## Optional helper

See [SETUP.md](SETUP.md). It uses a free Gemini key and a free Cloudflare Worker. The key never goes in the repository or the browser. If the helper is unset, over its cap, or down, the site uses the on-device generator and does not show an error.

## Run it locally

From this folder:

```bash
node tools/build.mjs
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`.
