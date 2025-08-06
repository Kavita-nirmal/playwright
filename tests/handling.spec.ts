import { test, expect } from '@playwright/test';

test('Handling web elements', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    await page.getByText('Check Box').click() //clicked on the link
    await page.locator('#domain_a').check()
    await page.waitForTimeout(1000)

    await expect(page.locator('#domain_a')).toBeChecked()
    await page.waitForTimeout(1000)

    await page.locator('#domain_b').check()
    await page.waitForTimeout(1000)
    await expect(page.locator('#domain_b')).toBeChecked()
    await page.waitForTimeout(1000)

    await page.locator('#domain_b').uncheck()
    await page.locator('#domain_a').uncheck()
    await expect(page.locator('#domain_b')).not.toBeChecked()
    await expect(page.locator('#domain_a')).not.toBeChecked()
})

test('Single select dropdow',async({page})=>{
await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
await page.getByText('Dropdown', {exact:true}).click()
await page.waitForTimeout(1000)
await page.locator('#country_code').selectOption('+91')
await expect(page.locator('#country_code')).toHaveValue('+91')
await page.waitForTimeout(1000)
await page.locator('#select3').selectOption('India')
await expect(page.locator('#select3')).toHaveValue('India')
await page.waitForTimeout(1000)

await page.locator('#select5').selectOption('Maharashtra')
await expect(page.locator('#select5')).toHaveValue('Maharashtra')
await page.waitForTimeout(1000)

//await page.locator("//label[.='City']/../select").selectOption('Pune') // how did we generated this xpath?

await expect(page.locator("//label[.='City']/../select")).toHaveValue('Pune')
await page.waitForTimeout(1000)

// await page.goto('https://www.amazon.in/')
// await page.locator('#searchDropdownBox').selectOption('Baby')
// await page.waitForTimeout(1000)

// await page.getByPlaceholder('Search Amazon.in').fill('baby')
// await expect(page.getByPlaceholder('Search Amazon.in')).toHaveValue('baby');
// await page.locator('#nav-search-submit-text').click()
// await expect(page).toHaveURL('https://www.amazon.in/s?k=baby&i=baby&ref=nb_sb_noss')

})

test.only('Multi Select Dropdown', async({page})=>{
await page.goto('https://demoapps.qspiders.com/ui/?scenario=1')
await page.getByText('Dropdown', {exact:true}).click()
await page.getByRole('link', {name:'Multi Select'}).click()
await page.locator('#select-multiple-native').selectOption(['Fjallraven - Foldsac...', 'Mens Casual Premium ...', 'Mens Cotton Jacket...'])
await page.waitForTimeout(2000)
await page.getByRole('button', {name:'Add'}).click()
await expect(page.locator('#select-multiple-native')).toHaveValues(['Fjallraven - Foldsac...', 'Mens Casual Premium ...', 'Mens Cotton Jacket...'])
await page.waitForTimeout(2000)

});


test('Handling Radio button', async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    await page.getByText('Radio Button').click()
    await page.waitForTimeout(1000)
    await page.locator("//input[@value='Upi']").check()
    await expect(page.locator("//input[@value='Upi']")).toBeChecked()
    });