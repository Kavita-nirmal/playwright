import { test, expect } from '@playwright/test';

test('Handling the frame', async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0')
const frame=await page.frameLocator('[class="w-full h-96"]')
await page.waitForTimeout(2000)
await frame.locator('#username').fill('kavita')
await frame.locator('#password').fill('12345')
await page.waitForTimeout(2000)
await frame.getByRole('button', {name:'Login'}).click()
await page.waitForTimeout(2000)

await expect(page.locator('[class=""]')).toContainText('successful!')
})


test('nested',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/frames/nested?sublist=1')
    const pframe= await page.frameLocator('[class="w-full h-96"]')//paret frame
    const childframe= await pframe.locator('iframe').contentFrame()//childframe
    await childframe.locator('#email').fill('kavita@gmail.com')
    await childframe.locator('#password').fill('12345')
    await childframe.locator('#confirm-password').fill('12345')
    await page.waitForTimeout(2000)
    await childframe.getByRole('button', {name:'Sign Up'}).click()
     await page.waitForTimeout(2000)

})



test('Multiple frame',async({page})=>{ // not executed // resolved to 2 elements error
    await page.goto('https://demoapps.qspiders.com/ui/frames/multiple?sublist=2')


    const parentFrame= page.frameLocator('[class="w-full h-96"]') //parentframe
  
    await page.waitForTimeout(2000)
    await parentFrame.locator('#email').fill('Admin@gmail.com')
     await parentFrame.locator('//input[@id="password"]').fill('Admin@1234')
     await parentFrame.locator('//input[@id="confirm-password"]').fill('Admin@1234')
     await page.waitForTimeout(2000)
     await parentFrame.locator('#submitButton').click()
 

})

test('Nested with Multiple frame',async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/frames/nestedWithMultiple?sublist=3')
const mainframe= await page.frameLocator('[class="w-full h-96"]')
const child1= await mainframe.frameLocator('//div[@class="form_container"]//iframe')
const email= await child1.locator('iframe').nth(0).contentFrame()
await email.locator('#email').fill('Admin@gmail.com')

const password= await child1.locator('iframe').nth(1).contentFrame()
await password.locator('#password').fill('Admin@1234')

const confirm_password= await child1.locator('iframe').nth(2).contentFrame()
await confirm_password.locator('#confirm').fill('Admin@1234')
await page.waitForTimeout(2000)
})

test.only('Window alert frame',async({page})=>{
 await page.goto('https://demoapps.qspiders.com/ui/frames/frameAlert?sublist=4')

 await page.frameLocator('')
    })