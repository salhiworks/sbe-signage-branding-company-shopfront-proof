#!/usr/bin/env node
// Visual review (PRODUCTION-WORKFLOW §8): every page type at 1440, 1280, 768,
// 390 and 320 px, the Shopfront Proof by day and by night, the request form
// step by step (opened from the Proof), the receipt and the demo dashboard, as
// compressed JPEGs. Against a served demo build:
//   npm run build:demo && node scripts/serve.mjs dist --port 4199 &
//   node scripts/screens.mjs <out-dir> [http://127.0.0.1:4199] [--admin-only]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const out = path.resolve(args[0] ?? 'screens');
const base = args[1] ?? 'http://127.0.0.1:4199';
fs.mkdirSync(out, { recursive: true });
const WIDTHS = [1440, 1280, 768, 390, 320];
const PAGES = {
  home: '/',
  services: '/services/',
  service: '/services/shopfront-signs/',
  'service-vehicle': '/services/vehicle-graphics/',
  projects: '/projects/',
  project: '/projects/a-red-arrow-on-a-pale-wall/',
  about: '/about/',
  areas: '/areas/',
  contact: '/contact/',
  privacy: '/privacy/',
  notfound: '/no-such-page/',
};
const sharp = (await import('sharp')).default;
const save = async (page, name, full = true) => {
  const buf = await page.screenshot({ fullPage: full, type: 'png', timeout: 180_000 });
  const meta = await sharp(buf).metadata();
  const w = Math.min(meta.width, 900);
  await sharp(buf).resize({ width: w }).jpeg({ quality: 58, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`));
};
const settle = async (page) => {
  // Load the lazy photographs, then scroll through once so every one is decoded before a full-page capture.
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll('img')) img.loading = 'eager';
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    await document.fonts.ready;
  });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(600);
};
const browser = await chromium.launch();
const adminOnly = process.argv.includes('--admin-only');
for (const width of adminOnly ? [] : WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(180_000);
  for (const [name, url] of Object.entries(PAGES)) {
    await page.goto(base + url, { waitUntil: 'load', timeout: 180_000 });
    await settle(page);
    await save(page, `${name}-${width}`);
  }
  // The Shopfront Proof: another sign, by night (the first screen only).
  await page.goto(base + '/', { waitUntil: 'load' });
  await settle(page);
  const desk = page.getByRole('form', { name: 'Try a sign on a shopfront' });
  await desk.getByRole('radio', { name: 'Lightbox' }).check();
  await desk.getByRole('radio', { name: 'Blue and white' }).check();
  await desk.getByRole('radio', { name: 'Wide sans' }).check();
  await desk.getByLabel(/Your words/).fill('Northern Bloom');
  await desk.getByRole('button', { name: 'Night view' }).click();
  await page.locator('.hero .stage').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await save(page, `proof-night-${width}`, false);
  // The form, step by step, from the Proof's "Ask for a quote with this".
  await desk.getByRole('button', { name: 'Ask for a quote with this' }).click();
  await page.getByRole('heading', { level: 2, name: /The sign/ }).waitFor();
  await save(page, `quote-1-sign-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /The place/ }).waitFor();
  await page.getByRole('group', { name: 'Where is it?' }).getByLabel('Area or town').fill('Lark Lane');
  await page.getByRole('group', { name: 'Where is it?' }).getByLabel(/Postcode district/).fill('L17 8XY');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('alert').waitFor();
  await save(page, `quote-2-place-error-${width}`);
  await page.getByRole('button', { name: 'Keep only L17' }).click();
  await page.getByRole('radio', { name: 'A café, restaurant or bar' }).check();
  await page.getByRole('radio', { name: 'In a conservation area' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Artwork and timing/ }).waitFor();
  await page.getByRole('radio', { name: 'We have a logo and its files (vector, PDF)' }).check();
  await page.getByRole('radio', { name: 'For an opening or a fixed date' }).check();
  await save(page, `quote-3-artwork-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Your details/ }).waitFor();
  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@kerb-visitor.example');
  await save(page, `quote-4-you-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('heading', { level: 2, name: /Check and send/ }).waitFor();
  await save(page, `quote-5-check-${width}`);
  await page.getByRole('button', { name: 'Send request' }).click();
  await page.locator('.receipt').waitFor();
  await save(page, `quote-6-receipt-${width}`);
  await page.close();
}
// The demo dashboard (the engine's), signed in.
for (const width of [1440, 390]) {
  // Signed in at desktop width (the demo's sign-in button), then shown at this width.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(180_000);
  await page.goto(base + '/admin/', { waitUntil: 'networkidle', timeout: 180_000 });
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor({ timeout: 180_000 });
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(1500);
  await save(page, `admin-leads-${width}`, false);
  await page.goto(base + '/admin/#/website', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  await save(page, `admin-website-${width}`, false);
  await page.close();
}
await browser.close();
console.log(`screens in ${out}`);
