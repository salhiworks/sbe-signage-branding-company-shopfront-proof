// A late web font must not move the page (Phase 07B). Fitted lines are sized
// from their characters, never measured, and every face has a metric-matched
// fallback (src/styles/index.css, scripts/measure-fonts.mjs): the headline,
// the introduction and the buttons keep their lines and their height whether
// Hubot Sans has arrived or not. Measured where the fallbacks' local fonts
// exist (macOS, Windows).
import { expect, test, type Page } from '@playwright/test';

async function hero(page: Page) {
  return page.evaluate(() => {
    const h = (sel: string) => Math.round(document.querySelector<HTMLElement>(sel)!.getBoundingClientRect().height);
    const lines = (sel: string) => {
      const el = document.querySelector<HTMLElement>(sel)!;
      return Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
    };
    return { title: h('.hero-title'), titleLines: document.querySelectorAll('.hero-title .fit-line').length, intro: lines('.hero-intro'), actions: h('.hero-actions') };
  });
}

for (const width of [1440, 390]) {
  test(`at ${width}px the hero keeps its lines when the web fonts are late`, async ({ browser, browserName }) => {
    test.skip(browserName !== 'chromium', 'the fallback sizes were measured in Chromium (scripts/measure-fonts.mjs)');
    const withFont = await browser.newPage({ viewport: { width, height: 900 } });
    await withFont.goto('/', { waitUntil: 'networkidle' });
    await withFont.evaluate(() => document.fonts.ready);
    const hasLocalFonts = await withFont.evaluate(() => {
      const w = (family: string) => {
        const s = document.createElement('span');
        s.textContent = 'Signs people read from across the road.';
        Object.assign(s.style, { position: 'absolute', fontFamily: family, fontSize: '40px', whiteSpace: 'nowrap' });
        document.body.append(s);
        const width = s.getBoundingClientRect().width;
        s.remove();
        return width;
      };
      return ['Arial', 'Arial Black'].every((f) => w(`'${f}', monospace`) !== w('monospace'));
    });
    test.skip(!hasLocalFonts, 'the local fallback fonts (Arial, Arial Black) are not installed on this machine');
    const real = await hero(withFont);
    const noFont = await browser.newPage({ viewport: { width, height: 900 } });
    await noFont.route(/\.woff2?$/, (route) => route.abort());
    await noFont.goto('/', { waitUntil: 'networkidle' });
    expect(await noFont.evaluate(() => [...document.fonts].some((f) => /Hubot|Ultra/.test(f.family) && f.status === 'loaded'))).toBe(false);
    const fallback = await hero(noFont);
    expect(fallback, `web font ${JSON.stringify(real)} / fallback ${JSON.stringify(fallback)}`).toEqual(real);
    await withFont.close();
    await noFont.close();
  });
}
