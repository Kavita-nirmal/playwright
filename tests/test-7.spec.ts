import { test, expect } from '@playwright/test';

test.only('test', async ({ page }) => {
  await page.goto('https://www.premierinn.com/gb/en/account/register.html?intcmp=navbar_register_button');
  await page.getByTestId('CookiePoliciesModal-AcceptAllButton').click();
  await page.getByTestId('DropdownComp-RegisterPIPage-Title-InnerDropdown-menuButton').click();
  await page.getByTestId('DropdownComp-RegisterPIPage-Title-InnerDropdown-1').click();
  await page.getByTestId('input-firstName').click();
  await page.getByTestId('input-firstName').fill('kavita');
  await page.getByTestId('input-lastName').click();
  await page.getByTestId('input-lastName').fill('nirmal');
  await page.getByTestId('input-email').click();
  await page.getByTestId('input-email').fill('kavita@gmail.com');
  await page.getByTestId('input-password').click();
  await page.getByTestId('input-password').fill('Jumpjoe@420');
  await page.getByTestId('input-confirmPassword').click();
  await page.getByTestId('input-confirmPassword').fill('Jumpjoe@420');
  await page.getByTestId('RegisterPIPage-Mobile-countrySelector').click();
  await page.getByText('United Kingdom (the)').click();
  await page.getByTestId('RegisterPIPage-Mobile-phoneNumber').click();
  await page.getByTestId('RegisterPIPage-Mobile-phoneNumber').fill('1234567890');
  await page.getByTestId('input-postcodeAddress').click();
  await page.getByTestId('input-postcodeAddress').fill('Lu5 5XE');
  await page.getByTestId('input-postcodeAddress').press('ArrowLeft');
  await page.getByTestId('input-postcodeAddress').fill('LU5 5XE');
  await page.getByTestId('PostcodeAddress-FindAddressBtn').click();
  await page.getByTestId('DropdownComp-PostcodeAddress-DropdownComp-0').click();
  await page.locator('label').filter({ hasText: 'I have read, understood and' }).locator('span').first().click();
  await page.getByTestId('RegisterPIPage-CreateAccount').click();
  
});