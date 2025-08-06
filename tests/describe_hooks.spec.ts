import { test, expect } from "@playwright/test";

test.beforeAll(()=>{
    console.log('before all');
    
})

test.beforeEach(()=>{
    console.log(' beforeEach');
    
})

test.afterAll(()=>{
    console.log(' afterAll');
    
})

test.afterEach(()=>{
    console.log(' afterEach');
    
})

test('fetch data', async ({ page }) => {
await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0')
await page.screenshot({path: './screenshot/screen1.png'})//complete screen
await page.locator('#select3').screenshot({path:'./screenshot/name.png'})

});

test('dboulclick',async({page})=>{
await page.goto('https://qa-practice.netlify.app/double-click')
await page.getByRole('button',{name:'Double click me'}).dblclick()
await page.waitForTimeout(1000)
await expect(page.locator('#double-click-result')).toContainText('double clicked!')
await page.waitForTimeout(1000)
});