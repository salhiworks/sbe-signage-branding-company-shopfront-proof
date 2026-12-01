// The owner's side, in the demo: the engine's own dashboard at /admin/ (never
// a starter's). A visitor's request reaches the leads, and words published in
// the dashboard — the headline, the accent, the Shopfront Proof's sample shop
// name — reach the website at once.
import { expect, test } from '@playwright/test';
import { brandingToCheck } from './site';

test.beforeEach(() => {
  test.skip(!!process.env.KK_URL, 'demo build only (the live rehearsal covers the live dashboard)');
});

test('a request sent on the website arrives in the demo dashboard’s leads', async ({ page }) => {
  await brandingToCheck(page, { area: 'Woolton', name: 'Lead Example', email: 'lead@kerb-visitor.example' });
  await page.getByRole('button', { name: 'Send request' }).click();
  const reference = (await page.locator('.receipt-reference').innerText()).trim();
  expect(reference).toMatch(/^DEMO/);
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/leads');
  const lead = page.getByRole('link', { name: /Lead Example/ }).first();
  await expect(lead).toBeVisible();
  await expect(lead).toContainText('Branding and sign artwork');
  await lead.click();
  await expect(page.getByText(reference).first()).toBeVisible();
  await expect(page.getByText('Woolton').first()).toBeVisible();
});

test('the owner edits the headline, the accent and the sample shop name, publishes, and the website shows them at once', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/website');
  await page.getByRole('link', { name: 'Brand' }).first().click();
  await page.getByText('Signal red', { exact: true }).click();
  await page.getByRole('link', { name: 'Home page — top' }).first().click();
  await page.getByLabel('Headline', { exact: true }).fill('Lettering for *every* street.');
  await page.getByRole('link', { name: 'The Shopfront Proof' }).first().click();
  await page.getByLabel('Sample shop name', { exact: true }).fill('Mabel & Pike');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByText(/Draft saved/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Publish' }).click();
  const confirm = page.getByRole('alertdialog', { name: /Publish your changes/ });
  await confirm.getByRole('button', { name: 'Publish' }).click();
  await expect(confirm).toBeHidden();
  await expect(page.getByText(/Published now/).first()).toBeVisible();
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lettering for every street.');
  await expect(page.locator('h1 .fit-line--accent')).toHaveText(['every']);
  expect(await page.locator('.site').evaluate((el) => getComputedStyle(el).getPropertyValue('--accent').trim())).toBe('#bb281d');
  await expect(page.locator('.stage .sign-words').first()).toHaveText('MABEL & PIKE');
  await expect(page.getByLabel(/Your words/)).toHaveAttribute('placeholder', 'Mabel & Pike');
});
