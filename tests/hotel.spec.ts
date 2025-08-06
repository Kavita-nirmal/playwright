import { test, expect } from '@playwright/test';


test.only('Signup, Create an account', async ({ page }) => {
  await page.goto('https://www.premierinn.com/gb/en/account/register.html');

  
  // 1. Accept cookies

  const acceptCookies = page.getByRole('button', { name: 'Accept all cookies' });
  //await page.waitForSelector(acceptCookies)
  await acceptCookies.waitFor({state:"visible",timeout:3000})

  if (await acceptCookies.isVisible({timeout: 10000})) {
     await acceptCookies.click({timeout: 10000});
   
  }  
  // 2. Click the Title dropdown
  const titleDropdown = page.locator('[data-testid="DropdownComp-RegisterPIPage-Title-InnerDropdown-menuButton"]');
  await titleDropdown.waitFor({ state: 'visible' });
   await titleDropdown.click();

  // 3. Wait until dropdown options are visible (ensure overlay is gone)
  const optionMrs = page.locator('[data-testid="DropdownComp-RegisterPIPage-Title-InnerDropdown-1"]');
  await optionMrs.waitFor({ state: 'visible' });

  // 4. Click on "Mrs"
  await optionMrs.click();

  // 5. Continue with form
  await page.getByPlaceholder('First name *').fill('Kavita');
  await page.getByPlaceholder('Last name *').fill('Nirmal');
  await page.getByPlaceholder('Email *').fill('Kavita@gmail.com')
  await page.locator('#password').fill('Jumpjoe@420')
  await page.getByPlaceholder('Confirm your password *').fill('Jumpjoe@420')
  await page.waitForTimeout(1000)

  //6. 
  //const country= page.locator('[data-testid="RegisterPIPage-Mobile-countrySelector"]')
  //const country=  page.locator("//span[text()='United Kingdom (the)']")
  //*[@data-testid="RegisterPIPage-Mobile-countrySelector"]//span[text()='+44']
  const country=await page.locator("//div[contains(@class, 'css-k008qs')][.//span[text()='+44']]")
  await country.waitFor({state:'visible'})
  country.click()

//Enter Phone Number
await page.getByPlaceholder('Phone number').fill('1234567890')
await page.goto('https://www.amazon.in/');
await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('mobile');
await page.getByRole('button', { name: 'mobile phone under 20000' }).click();
await page.getByRole('link', { name: 'Apply the filter Get It Today' }).click();
await page.locator('#a-autoid-26-announce').click();
await page.getByRole('link', { name: 'item in cart' }).click();
await page.getByRole('button', { name: 'Proceed to Buy Buy Amazon' }).click();
await page.getByPlaceholder('Postcode *').fill('LU5 5XE')
await page.getByRole('button',{name:'Find address'}).click();

 await page.waitForTimeout(5000)


  
});



    