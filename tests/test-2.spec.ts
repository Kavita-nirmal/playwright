import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.premierinn.com/gb/en/home.html');
  await page.getByRole('textbox', { name: 'Enter place, postcode or hotel' }).click();
  await page.getByRole('textbox', { name: 'Enter place, postcode or hotel' }).fill('london');
  await page.getByText('London, UK', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Check in / Check out' }).click();
  await page.getByRole('button', { name: 'Tuesday 5 August' }).click();
  await page.locator('#search-console-form #August-2025 div').filter({ hasText: /^5$/ }).locator('div').click();
  await page.getByRole('textbox', { name: 'Check in / Check out' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
});