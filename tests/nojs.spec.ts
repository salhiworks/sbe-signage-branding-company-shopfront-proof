import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your request');
      // Text, not an empty shell waiting for a script.
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: /phone \(0151 496 0418\)/ })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('a service page carries its description, its quotation note, what is included and its honest notes', async ({ page }) => {
    await page.goto('/services/window-graphics/');
    await expect(page.getByRole('heading', { level: 1, name: 'Window graphics' })).toBeVisible();
    await expect(page.getByText('Quoted from your answers, or after a visit').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.locator('.included').getByText('Markings on glass doors and screens')).toBeVisible();
    await expect(page.getByRole('complementary', { name: 'Good to know' })).toContainText('landlord');
  });

  test('the Shopfront Proof shows its sign, and its desk is a plain form that still reaches the request page', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero .sign-words')).toHaveText('FENNEL & FIG');
    await expect(page.getByRole('button', { name: 'Night view' })).toBeHidden();
    await page.getByRole('radio', { name: 'Lightbox' }).check();
    await page.getByRole('button', { name: 'Ask for a quote with this' }).click();
    await expect(page).toHaveURL(/\/quote\/\?service=shopfront-signs&fascia=lightbox&window=frost&door=1&aboard=1&colour=black&style=classic&wording=$/);
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
  });

  test('a project page shows every photograph of the project, described', async ({ page }) => {
    await page.goto('/projects/a-neon-style-peace-sign/');
    // The project's own photograph (other projects' tiles below are links whose title is the text, so
    // their cover images are decorative by design).
    const photos = page.locator('img.project-cover, .project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    expect(await photos.count()).toBeGreaterThanOrEqual(1);
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
