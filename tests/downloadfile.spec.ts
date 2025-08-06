import { test, expect } from '@playwright/test';
test('Download the file', async({page}) => {

    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0')
await page.getByPlaceholder('Enter text here').fill('Playwright file download')
const downloadpromise=page.waitForEvent('download')
await page.getByRole('button',{name:'Download'}).click();
const download=await downloadpromise
//await download.saveAs('./download/' + download.suggestedFilename())
await download.saveAs('C:/Users/Lenovo/OneDrive/Desktop/Aru' + download.suggestedFilename())//local system path
expect(download.suggestedFilename()).toBe('mytextfile.txt') //suggestedFilename() this returns name of the file.

    });

