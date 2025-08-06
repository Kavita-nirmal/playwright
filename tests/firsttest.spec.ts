import { test, expect } from '@playwright/test';
import { register } from 'module';

test('first test', async ({ page }) => {
  await page.goto('https://demoapps.qspiders.com/ui?scenario=1');
  await page.waitForTimeout(1000);

  await page.getByPlaceholder('Enter your name').fill('Kavita');

  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Enter Your Email').fill('kavita@gmail.com');
  
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('Enter your password').fill('password');

  await expect(page.getByRole('button',{name:'Register'})).toBeEnabled();
  await page.getByRole('button',{name:'Register'}).click()
});

// test('second test',

// )