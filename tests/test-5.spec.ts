import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.premierinn.com/gb/en/home.html');
  await page.getByRole('button', { name: 'Accept all cookies' }).click();
  await page.getByRole('link', { name: 'Sign up' }).click();
  
  
});