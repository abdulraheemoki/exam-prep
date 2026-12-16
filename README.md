# Quire

Free exam practice. Pick what you are sitting, or build a study tool from files already on your computer. No account, no fee, no past papers copied from an exam board.

The site is static. GitHub Pages serves it at `https://abdulraheemoki.github.io/exam-prep/`.

## What a visitor can do

1. Choose education, a driving theory test, a citizenship test, a professional qualification, an admissions or language test, or something that is not listed.
2. Choose a country. The list is searchable.
3. Choose the exam and the subject. University degrees list common modules, including the sciences. Nigeria includes WAEC, NECO, JAMB, BECE, and, where the banks have been built, IJMB, JUPEB and NABTEB.
4. Either use the built-in bank or upload PDF, PowerPoint, Word or text files. Several files are fine. They are read in the browser.
5. Revise from a topic guide, flip cards, a practice quiz with explanations, and a timed mock. Scores and weak topics stay in `localStorage` on that device.
6. Save a single HTML file to keep.

Writing and speaking tasks, on the language tests, have a timer, a checklist and an example answer. If the optional helper in `js/config.js` is switched on, a candidate can also ask for practice feedback. With it left as an empty string, nothing is sent anywhere.

Built-in questions are original. They are not WAEC, NECO, JAMB, IJMB, JUPEB, NABTEB, GCSE, A-level, DVSA or Life in the UK papers. The real driving theory test also has a hazard-perception video, which this site does not show. The real Life in the UK test is 24 questions in 45 minutes, pass mark 18. The car theory multiple-choice paper is 50 questions in 57 minutes, pass mark 43.

## Add a country, an exam or a question

Question banks are one JSON file per subject, in `data/banks/`, loaded only when that subject is opened. The catalogue is `data/catalog.json`. Both are generated.

1. Add original questions to a pool in `tools/pools/`. Each item has `tags`, `topic`, `q`, `choices` (four is usual), `answer` as a 0-based index, and `why`. A writing task can use a `prompt` object instead of choices: `skill`, `prompt`, `minutes`, `minWords`, `checklist`, `model`.
2. Point a subject at those tags in `tools/build.mjs`. A subject needs a `subjectId`, a title, the tags, and how many questions to draw. Countries and their school exams are listed in the same file. Shared degrees, professional papers and admissions tests are the arrays near the bottom.
3. Run `node tools/build.mjs`. It rewrites `data/catalog.json`, `data/banks/` and `data/counts.json`. A subject with fewer than the minimum questions is left out, and the script prints the gap.
4. Push `main`. The workflow in `.github/workflows/pages.yml` publishes the site. The first time, open the repository on GitHub, go to Settings, Pages, and set the source to GitHub Actions if it is not already. GitHub does not let the ordinary workflow token turn Pages on by itself. After that, every push to `main` updates the live site.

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
