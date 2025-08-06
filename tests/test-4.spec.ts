import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.premierinn.com/gb/en/search.html?searchModel.searchTerm=London,%20UK&PLACEID=ChIJdd4hrwug2EcRmSrV3Vo6llI&ARRdd=5&ARRmm=8&ARRyyyy=2025&NIGHTS=3&ROOMS=1&ADULT1=1&CHILD1=0&COT1=0&INTTYP1=DB&BOOKINGCHANNEL=WEB&SORT=1&VIEW=2');
  await page.getByTestId('CookiePoliciesModal-AcceptAllButton').click();
  await page.getByTestId('SRP-price-per-night-rooms-ppn-second').click();
  await page.getByTestId('SRP-price-per-night-rooms-tp-first').click();
});