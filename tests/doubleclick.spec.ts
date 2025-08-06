import { test, expect } from '@playwright/test';
import { register } from 'module';

test('dboulclick@smoke',async({page})=>{
await page.goto('https://qa-practice.netlify.app/double-click')
await page.getByRole('button',{name:'Double click me'}).dblclick()
await page.waitForTimeout(1000)
await expect(page.locator('#double-click-result')).toContainText('double clicked!')
await page.waitForTimeout(1000)
});

test('drag and drop@smoke',async({page})=>{
  await page.goto('https://demoapps.qspiders.com/ui')
  await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0')
  await page.getByText('Mouse Actions').click()
  await page.getByText('Drag & Drop',{exact:true}).click()
  await page.getByText('Drag Position').click()
  await page.getByText('Mobile Charger').dragTo(page.getByText('Mobile Accessories'))
  
await page.waitForTimeout(1000)

}); 

test('scroll into element',async({page})=>{
await page.goto('https://www.amazon.in/')
await page.getByRole('link',{name:'Help'}).scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)
});

test('rightclick',async({page})=>{
await page.goto('https://demoapps.qspiders.com/ui/mouseHover/tab?sublist=3')
await page.getByText('Home & Living')
})