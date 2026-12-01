#!/usr/bin/env node
// Measures the two kinds of numbers the type system depends on, against a
// served build (it loads the site's own fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4199 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4199/]
//
// 1. `k` — the average advance of a capital, as a share of the font size, in
//    each fitted style (src/styles/index.css --k-wide / --k-narrow, and the
//    lettering styles of the Shopfront Proof in src/site/mockup.ts), measured
//    on sample lines and divided by their capWidth (src/site/model.ts).
// 2. `size-adjust` — each metric-matched fallback face's width against the web
//    font it stands in for (the @font-face rules at the top of index.css).
// Needs Playwright's Chromium.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4199/';
// The same estimate as src/site/model.ts (capWidth).
const capWidth = (line) => {
  let w = 0;
  for (const ch of line.toUpperCase()) {
    if (ch === ' ') w += 0.42;
    else if (/[IJ1]/.test(ch)) w += 0.5;
    else if (/[.,:;'’!|]/.test(ch)) w += 0.36;
    else if (/[-–—()]/.test(ch)) w += 0.6;
    else if (/[MW&]/.test(ch)) w += 1.22;
    else w += 1;
  }
  return w;
};
const LINES = ['SIGNS PEOPLE', 'READ FROM', 'ACROSS THE', 'ROAD.', 'THE SMALL PRINT,', 'IN LARGE PRINT.', 'WHAT’S GOING ON', 'YOUR WALL?', 'KERB & KERN', 'FENNEL & FIG', 'SHOPFRONT SIGNS', 'WINDOW GRAPHICS', 'PAGE NOT FOUND', 'SAMPLE WORK', 'GET IN TOUCH'];
const STYLES = [
  { use: '--k-wide (Hubot 125%, 850)', family: "'Hubot Sans Variable'", weight: 850, stretch: '125%' },
  { use: '--k-narrow (Hubot 75%, 800)', family: "'Hubot Sans Variable'", weight: 800, stretch: '75%' },
  { use: 'mock-up grotesk (Hubot 125%, 850, +0.02em)', family: "'Hubot Sans Variable'", weight: 850, stretch: '125%', spacing: 0.02 },
  { use: 'mock-up condensed (Hubot 75%, 800, +0.03em)', family: "'Hubot Sans Variable'", weight: 800, stretch: '75%', spacing: 0.03 },
  { use: 'mock-up classic (Ultra, +0.03em)', family: "'Ultra'", weight: 400, stretch: '100%', spacing: 0.03 },
];
const TEXT = ['Shopfronts, illuminated signs, window graphics, vehicle graphics and wayfinding — drawn to your building, proofed before anything is made, and fitted.', 'Services Work About Areas Contact Ask for a sign quote'];
const FALLBACKS = [
  { use: 'KK Text Fallback (Hubot 100%, 400 vs Arial)', family: "'Hubot Sans Variable'", weight: 400, stretch: '100%', fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'KK Text Fallback bold (Hubot 100%, 700 vs Arial Bold)', family: "'Hubot Sans Variable'", weight: 700, stretch: '100%', fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
  { use: 'KK Wide Fallback (Hubot 125%, 850 vs Arial Black)', family: "'Hubot Sans Variable'", weight: 850, stretch: '125%', fallback: "'Arial Black'", fallbackWeight: 900, samples: LINES },
  { use: 'KK Narrow Fallback (Hubot 75%, 800 vs Arial Narrow Bold)', family: "'Hubot Sans Variable'", weight: 800, stretch: '75%', fallback: "'Arial Narrow'", fallbackWeight: 700, samples: LINES },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const out = await page.evaluate(
  async ({ STYLES, FALLBACKS, LINES, widths }) => {
    const measure = (family, weight, stretch, spacing, text) => {
      const span = document.createElement('span');
      span.textContent = text;
      Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontStretch: stretch, fontSize: '100px', letterSpacing: `${spacing ?? 0}em` });
      document.body.append(span);
      const w = span.getBoundingClientRect().width;
      span.remove();
      return w;
    };
    const k = [];
    for (const s of STYLES) {
      await document.fonts.load(`${s.weight} 100px ${s.family}`);
      const ratios = LINES.map((l, i) => measure(s.family, s.weight, s.stretch, s.spacing, l) / 100 / widths[i]).sort((a, b) => a - b);
      k.push({ use: s.use, median: ratios[Math.floor(ratios.length / 2)].toFixed(3), max: ratios.at(-1).toFixed(3), min: ratios[0].toFixed(3) });
    }
    const fb = [];
    for (const c of FALLBACKS) {
      let web = 0;
      let local = 0;
      for (const t of c.samples) {
        web += measure(c.family, c.weight, c.stretch, 0, t);
        local += measure(c.fallback, c.fallbackWeight, '100%', 0, t);
      }
      fb.push({ use: c.use, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
    }
    return { k, fb };
  },
  { STYLES, FALLBACKS, LINES, widths: LINES.map(capWidth) },
);
console.table(out.k);
console.table(out.fb);
await browser.close();
