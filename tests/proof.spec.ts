// The Shopfront Proof: a sign drawn on a photograph of a shopfront, tried in
// the trade's own words (fascia, light, glass, door, A-board, colours,
// lettering, the visitor's wording, day and night), then handed to the
// request form. Every control is a native radio, checkbox, text field or
// toggle button; the desk is a plain GET form, so it reaches the request page
// without JavaScript too (nojs.spec.ts).
import { expect, test, type Page } from '@playwright/test';

const stage = (page: Page) => page.locator('.hero .stage');
const desk = (page: Page) => page.getByRole('form', { name: 'Try a sign on a shopfront' });

test('the visual starts as a fictional shop with halo-lit letters, and says it is a sketch on a stock photograph', async ({ page }) => {
  await page.goto('/');
  await expect(stage(page)).toHaveAttribute('data-fascia', 'halo');
  await expect(stage(page).locator('.sign-words')).toHaveText('FENNEL & FIG');
  await expect(stage(page)).toContainText('Visual · stock photograph · fictional name');
  await expect(stage(page)).toContainText('not a design, a proof or a size');
  await expect(desk(page).getByText('Your sketch:')).toBeVisible();
  await expect(desk(page)).toContainText('Built-up letters, lit from behind');
});

test('every choice changes the drawing and the words that describe it', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const d = desk(page);
  await d.getByRole('radio', { name: 'Lightbox' }).check();
  await expect(stage(page)).toHaveAttribute('data-fascia', 'lightbox');
  await d.getByRole('radio', { name: 'Cut lettering' }).check();
  await expect(stage(page)).toHaveAttribute('data-window', 'lettering');
  await d.getByRole('checkbox', { name: 'A-board' }).uncheck();
  await expect(stage(page)).toHaveAttribute('data-aboard', 'off');
  await d.getByRole('radio', { name: 'Oxblood and cream' }).check();
  await expect(stage(page)).toHaveAttribute('data-colour', 'oxblood');
  await d.getByRole('radio', { name: 'Tall condensed' }).check();
  await expect(stage(page)).toHaveAttribute('data-style', 'condensed');
  await d.getByLabel(/Your words/).fill('Northern Bloom');
  await expect(stage(page).locator('.sign-words')).toHaveText('NORTHERN BLOOM');
  await expect(d.locator('.desk-summary')).toHaveText(/a lightbox, cut-vinyl lettering on the window and opening hours on the door; oxblood and cream; tall condensed lettering\./i);
  await expect(stage(page).locator('.aboard')).toBeHidden();
});

test('night shows what light does — and only lit signs carry the consent and electrician note', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const d = desk(page);
  const night = d.getByRole('button', { name: 'Night view' });
  await expect(night).toHaveAttribute('aria-pressed', 'false');
  await night.click();
  await expect(night).toHaveAttribute('aria-pressed', 'true');
  await expect(stage(page)).toHaveAttribute('data-night', 'on');
  const lit = d.locator('.desk-note--lit');
  await expect(lit).toContainText('advertisement consent');
  await expect(lit).toContainText('qualified electrician');
  await d.getByRole('radio', { name: 'Painted panel' }).check();
  await expect(lit).toHaveCount(0);
  // An unlit panel goes dark at night.
  expect(await stage(page).locator('.sign').evaluate((el) => getComputedStyle(el).filter)).toContain('brightness');
});

test('the controls work from the keyboard: arrow keys move between fascias', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const halo = desk(page).getByRole('radio', { name: 'Built-up letters, halo-lit' });
  await halo.focus();
  await page.keyboard.press('ArrowRight');
  await expect(desk(page).getByRole('radio', { name: 'Lightbox' })).toBeChecked();
  await expect(stage(page)).toHaveAttribute('data-fascia', 'lightbox');
});

test('“Ask for a quote with this” opens the request with the shopfront, the lighting and a note already filled in', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const d = desk(page);
  await d.getByRole('radio', { name: 'Panel, trough-lit' }).check();
  await d.getByRole('checkbox', { name: 'Door vinyl' }).uncheck();
  await d.getByRole('radio', { name: 'Green and cream' }).check();
  await d.getByLabel(/Your words/).fill('Mabel & Pike');
  await d.getByRole('button', { name: 'Ask for a quote with this' }).click();
  await expect(page).toHaveURL(/\/quote\/\?service=shopfront-signs&fascia=trough&window=frost&aboard=1&colour=green&style=classic&wording=Mabel\+%26\+Pike$/);
  await expect(page.getByRole('radio', { name: /Shopfront signs/ })).toBeChecked();
  const parts = page.getByRole('group', { name: 'What should the shopfront have?' });
  await expect(parts.getByRole('checkbox', { name: /A fascia sign/ })).toBeChecked();
  await expect(parts.getByRole('checkbox', { name: /Lettering or graphics on the window/ })).toBeChecked();
  await expect(parts.getByRole('checkbox', { name: /An A-board/ })).toBeChecked();
  await expect(parts.getByRole('checkbox', { name: /Door vinyl/ })).not.toBeChecked();
  await expect(page.getByRole('radio', { name: /Lit from outside/ })).toBeChecked();
  await page.getByRole('radio', { name: 'From across the street' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The place/ })).toBeVisible();
  await page.getByRole('group', { name: 'Where is it?' }).getByLabel('Area or town').fill('Allerton Road');
  await page.getByRole('radio', { name: 'A café, restaurant or bar' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Artwork and timing/ })).toBeVisible();
  const notes = page.getByLabel(/Anything else/);
  await expect(notes).toHaveValue(/^From the shopfront visual: A fascia panel lit by a trough light, a frosted band on the window and an A-board; green and cream; signwriter’s serif lettering\. Wording: “Mabel & Pike”\.$/);
});

test('the sample name is never carried into a request', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await desk(page).getByRole('button', { name: 'Ask for a quote with this' }).click();
  await expect(page).toHaveURL(/wording=$/);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('group', { name: 'Where is it?' }).getByLabel('Area or town').fill('Crosby');
  await page.getByRole('radio', { name: 'A shop' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  const notes = page.getByLabel(/Anything else/);
  await expect(notes).toHaveValue(/^From the shopfront visual: /);
  await expect(notes).not.toHaveValue(/Fennel/);
});

test('the shopfront service shows a different sign on the same photograph', async ({ page }) => {
  await page.goto('/services/shopfront-signs/');
  const sketch = page.locator('.service-hero-image .stage');
  await expect(sketch).toHaveAttribute('data-fascia', 'lightbox');
  await expect(sketch).toHaveAttribute('data-night', 'on');
  await expect(page.getByRole('link', { name: 'Try a sign on a shopfront' })).toHaveAttribute('href', '/#shopfront-proof');
});
