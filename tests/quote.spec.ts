import { expect, test, type Page } from '@playwright/test';
import { brandingToCheck, collectErrors, continueTo } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The sign/ })).toBeVisible();
}
const where = (page: Page, name = 'Where is it?') => page.getByRole('group', { name });

test('an illuminated sign from the first step to a receipt: five steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The sign' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Illuminated signs/ }).check();
  await page.getByRole('radio', { name: 'Built-up letters lit from behind (halo)' }).check();
  await page.getByRole('radio', { name: 'Outside, on the front of the building' }).check();
  await page.getByRole('radio', { name: 'From across the street' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The place/ })).toBeFocused();
  await expect(page.getByText('The area and the postcode district only')).toBeVisible();
  await where(page).getByLabel('Area or town').fill('Lark Lane');
  await where(page).getByLabel(/Postcode district/).fill('L17');
  await page.getByRole('radio', { name: 'A café, restaurant or bar' }).check();
  await page.getByRole('group', { name: /power supply/ }).getByRole('radio', { name: 'Yes' }).check();
  await page.getByRole('radio', { name: 'In a conservation area' }).check();
  await page.getByRole('radio', { name: 'Not yet' }).check();
  await page.getByRole('radio', { name: 'We rent — we still need to ask' }).check();
  await page.getByLabel(/Rough sizes/).fill('Fascia about 4.5 m by 60 cm');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Artwork and timing/ })).toBeFocused();
  await page.getByRole('radio', { name: 'We have a logo, but not the original files' }).check();
  await page.getByRole('radio', { name: 'For an opening or a fixed date' }).check();
  await page.getByLabel(/Anything else/).fill('The name should read “Fennel & Fig”, in gold.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Your details/ })).toBeFocused();
  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@kerb-visitor.example');
  await page.getByRole('radio', { name: 'Email', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  for (const words of ['Illuminated signs', 'Built-up letters lit from behind (halo)', 'Lark Lane, L17', 'In a conservation area', 'We rent — we still need to ask', 'Fascia about 4.5 m by 60 cm', 'We have a logo, but not the original files']) await expect(review).toContainText(words);
  await expect(page.getByText('This asks for a quotation — it is not an order.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is made unless you accept the quotation and sign off the proof.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The sign/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Shopfront signs/ })).toBeFocused();
  await page.getByRole('radio', { name: /Vehicle graphics/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText(/Choose/);
  await expect(page.getByRole('group', { name: 'What kind of vehicle?' })).toHaveAttribute('aria-describedby', /error/);
});

test('the form asks what a sign maker needs — never a street address, a registration number, codes or payment details', async ({ page }) => {
  await openForm(page, '?service=vehicle-graphics');
  await page.getByRole('radio', { name: 'A medium or large panel van' }).check();
  await page.getByRole('radio', { name: 'Two to five' }).check();
  await page.getByRole('radio', { name: 'A part wrap — some panels' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(where(page, 'Where is the vehicle based?')).toBeVisible();
  // No street-address field anywhere in the form: an area and a postcode district only.
  await expect(page.locator('input[autocomplete="street-address"]')).toHaveCount(0);
  await expect(page.getByLabel(/^Address/)).toHaveCount(0);
  const words = (await page.locator('form').innerText()).toLowerCase();
  for (const never of ['registration number?', 'number plate', 'alarm code', 'sort code', 'account number', 'card number', 'passport']) expect(words, never).not.toContain(never);
  await expect(page.getByRole('group', { name: 'Is the vehicle leased or on finance?' })).toBeVisible();
});

test('a full postcode gets a gentle offer to keep only the district', async ({ page }) => {
  await openForm(page, '?service=window-graphics');
  await page.getByRole('checkbox', { name: 'Opening hours on the door' }).check();
  await page.getByRole('radio', { name: 'One window or a door' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  const postcode = where(page).getByLabel(/Postcode district/);
  await postcode.fill('l17 8xy');
  await page.getByRole('button', { name: 'Keep only L17' }).click();
  await expect(postcode).toHaveValue('L17');
  await expect(page.getByRole('button', { name: /Keep only/ })).toHaveCount(0);
});

test('the questions follow the service: branding asks for the brief, not the building', async ({ page }) => {
  await openForm(page, '?service=branding-artwork');
  await expect(page.getByRole('group', { name: 'What do you need?' })).toBeVisible();
  await page.getByRole('checkbox', { name: 'A refresh of the logo we have' }).check();
  await page.getByRole('radio', { name: 'A new name, or a rebrand' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(where(page, 'Where is the business?')).toBeVisible();
  await expect(page.getByRole('group', { name: /listed, or in a conservation area/ })).toHaveCount(0);
  await expect(page.getByRole('group', { name: /What kind of premises/ })).toHaveCount(0);
});

test('a hoarding asks how many, and the target date is a target, not a booking', async ({ page }) => {
  await openForm(page, '?service=boards-banners');
  await page.getByRole('radio', { name: 'A hoarding around a building site' }).check();
  await page.getByLabel(/How many/).fill('12');
  await continueTo(page, /The place/);
  await where(page).getByLabel('Area or town').fill('City centre');
  await continueTo(page, /Artwork and timing/);
  await expect(page.getByText('A target, not a booking.')).toBeVisible();
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await brandingToCheck(page);
  await page.getByRole('button', { name: /Change\s*your details/ }).click();
  await page.getByRole('textbox', { name: /^Email/ }).fill('');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call', exact: true }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@kerb-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0151 496 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the sign/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The sign/ })).toBeFocused();
});

test('the done steps can be revisited from the row of boards', async ({ page }) => {
  await brandingToCheck(page);
  await page.getByRole('button', { name: /The place.*change/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The place/ })).toBeFocused();
  await expect(where(page, 'Where is the business?').getByLabel('Area or town')).toHaveValue('Lark Lane');
});

test('the demo offers fictional sample details', async ({ page }) => {
  test.skip(!!process.env.KK_URL, 'demo build only');
  await page.goto('/quote/?service=branding-artwork', { waitUntil: 'networkidle' });
  await page.getByRole('checkbox', { name: 'A new logo' }).check();
  await page.getByRole('radio', { name: 'Not sure yet' }).check();
  await continueTo(page, /The place/);
  await where(page, 'Where is the business?').getByLabel('Area or town').fill('Crosby');
  await continueTo(page, /Artwork and timing/);
  await page.getByRole('radio', { name: 'No fixed date — planning ahead' }).check();
  await continueTo(page, /Your details/);
  await page.getByRole('button', { name: 'Fill in fictional sample details' }).click();
  await expect(page.getByLabel('Your name')).not.toHaveValue('');
  await expect(page.getByRole('textbox', { name: /^Email/ })).toHaveValue(/@demo\.example$/);
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '0151 496 0418' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
