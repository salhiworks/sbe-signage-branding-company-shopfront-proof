import { expect, test } from '@playwright/test';
import { collectErrors, solidPng, PAGES, sideways, WIDTHS } from './site';

test.describe('every page', () => {
  for (const path of PAGES) {
    test(`${path} — one h1, no errors, every image described, nothing sideways`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(path, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main')).toBeVisible();
      // Every image has an alternative text attribute (empty only when a link, a caption or the desk's words already say it).
      expect(await page.locator('img:not([alt])').count()).toBe(0);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        expect(await sideways(page), `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
      expect(errors).toEqual([]);
    });
  }
});

test('a built page is drawn once: when nothing changed since the build, its live refresh changes nothing', async ({ page }) => {
  test.skip(!!process.env.KK_URL, 'a live build may have been published to since its last build');
  // The refresh runs once the page is idle and marks the page; equal data means no second render.
  for (const path of ['/', '/projects/a-red-arrow-on-a-pale-wall/', '/services/shopfront-signs/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-live-data', 'unchanged');
  }
});

test('an unknown address answers 404 with a "Page not found" page and the way back', async ({ page }) => {
  const errors = collectErrors(page);
  const response = await page.goto('/no-such-page/', { waitUntil: 'networkidle' });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Home' }).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('a deep link without its final slash is sent to the page', async ({ request }) => {
  const response = await request.get('/services/vehicle-graphics', { maxRedirects: 0 });
  expect(response.status()).toBe(301);
  expect(response.headers()['location']).toBe('/services/vehicle-graphics/');
});

test('the header menu works on a phone, and the current page is marked', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about/');
  const menu = page.locator('.nav-narrow summary');
  await expect(menu).toBeVisible();
  await menu.click();
  const about = page.locator('.nav-narrow').getByRole('link', { name: 'About' });
  await expect(about).toHaveAttribute('aria-current', 'page');
  await page.locator('.nav-narrow').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/\/services\/$/);
});

test('the headline is set in fitted lines that read as one sentence', async ({ page }) => {
  await page.goto('/');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toHaveText('Signs people read from across the road.');
  expect(await h1.locator('.fit-line').count()).toBeGreaterThanOrEqual(3);
  await expect(h1.locator('.fit-line--accent')).toHaveText(['read from']);
});

test('services hang as a wall of sign samples, each linked to its page — and the totem lists them too', async ({ page }) => {
  await page.goto('/');
  const wall = page.locator('.sign-wall');
  await expect(wall.locator('.sign-sample')).toHaveCount(7);
  await expect(wall.locator('.plate')).toHaveCount(7);
  await wall.getByRole('link', { name: /Vehicle graphics/ }).click();
  await expect(page).toHaveURL(/\/services\/vehicle-graphics\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Vehicle graphics' })).toBeVisible();
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Services directory' }).getByRole('link', { name: /Window graphics/ }).click();
  await expect(page).toHaveURL(/\/services\/window-graphics\/$/);
});

test('the small print is in large print on the home page: consent, listed buildings, landlords, height, electrics, leases', async ({ page }) => {
  await page.goto('/');
  const notes = page.locator('.small-print');
  await expect(notes.getByRole('heading', { level: 2 })).toHaveText(/The small print, in large print\./i);
  for (const words of ['advertisement consent', 'listed building consent', 'Ask your landlord', 'access equipment', 'qualified electrician', 'lease']) await expect(notes).toContainText(words);
});

test('a service page carries its own honest notes', async ({ page }) => {
  await page.goto('/services/illuminated-signs/');
  const notes = page.getByRole('complementary', { name: 'Good to know' });
  await expect(notes).toContainText('advertisement consent');
  await expect(notes).toContainText('qualified electrician');
  await page.goto('/services/vehicle-graphics/');
  await expect(page.getByRole('complementary', { name: 'Good to know' })).toContainText('lease');
});

test('sample work: filtering by service, and the demonstration label on every example', async ({ page }) => {
  await page.goto('/projects/', { waitUntil: 'networkidle' });
  await expect(page.locator('.project-tile')).toHaveCount(6);
  await page.getByRole('button', { name: 'Interior and wayfinding signs', exact: true }).click();
  await expect(page.locator('.project-tile')).toHaveCount(2);
  await expect(page.getByRole('status')).toHaveText('2 examples shown');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('.project-tile')).toHaveCount(6);
  await page.goto('/projects/choosing-the-colours/');
  await expect(page.getByText("Demonstration example — stock photographs, not this business's own work.")).toBeVisible();
});

test('areas stand as street-name plates with their postcode districts', async ({ page }) => {
  await page.goto('/areas/');
  const plates = page.locator('.street-plates .street-plate');
  expect(await plates.count()).toBeGreaterThanOrEqual(1);
  await expect(page.locator('.street-plates')).toContainText('Lark Lane and Aigburth');
  await expect(page.locator('.street-plates')).toContainText('L17');
});

test('before and after: an owner pairs two photos, and visitors get a slider that works with the keyboard', async ({ page }) => {
  test.skip(!!process.env.KK_URL, 'uses the demo dashboard (the live rehearsal covers the live one)');
  // The bundled demo has no before/after (no genuine matching stock pair exists), so the owner adds
  // one in the demo dashboard — with two plain synthetic images, never unrelated photographs.
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/projects');
  await page.getByRole('link', { name: /A red arrow on a pale wall/ }).first().click();
  await page.locator('#sbe-photos input[type=file]').setInputFiles([
    { name: 'before.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [168, 150, 132]) },
    { name: 'after.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [47, 74, 63]) },
  ]);
  for (const [n, role] of [[2, 'Before'], [3, 'After']] as const) {
    await page.getByLabel(`Describe photo ${n}`).fill(`Test image ${role.toLowerCase()}`);
    await page.locator('#sbe-photos .sbe-image-card').nth(n - 1).getByLabel('Shows').selectOption({ label: role });
  }
  await page.getByRole('button', { name: 'Save photos' }).click();
  await expect(page.getByText('Photos saved')).toBeVisible();
  await page.goto('/projects/a-red-arrow-on-a-pale-wall/', { waitUntil: 'networkidle' });
  const slider = page.getByRole('slider', { name: /Compare before and after/ });
  await expect(slider).toHaveValue('50');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('52');
  await expect(slider).toHaveAttribute('aria-valuetext', '52% before, 48% after');
  const clip = await page.locator('.before-after-before').evaluate((el) => getComputedStyle(el).clipPath);
  expect(clip).toContain('48%');
});

test('the demo is never indexed and says it is a demo on every page', async ({ page, request }) => {
  test.skip(!!process.env.KK_URL, 'a live build is indexable by design (checked by the live rehearsal)');
  for (const path of ['/', '/services/shopfront-signs/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.getByRole('note').first()).toContainText('Demo website');
  }
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
});
