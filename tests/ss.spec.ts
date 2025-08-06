import { test, expect } from '@playwright/test';

test.only('fetch data', async ({ page }) => {
await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0')
await page.screenshot({path: './screenshot/screen1.png'})//complete screen
await page.locator('#select3').screenshot({path:'./screenshot/name.png'})

});