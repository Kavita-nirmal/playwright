import { test, expect } from '@playwright/test';
import path from 'path';

test('Uploading files', async({page}) => {
await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#singleFileInput').scrollIntoViewIfNeeded()
await page.locator('#singleFileInput').setInputFiles((path.join(__dirname,'../resume.txt')))

await page.waitForTimeout(3000)
await page.getByRole('button',{name:'Upload Single File'}).click()

const status= await page.locator('#singleFileStatus').textContent()

expect(status).toContain('Single file selected')
await page.waitForTimeout(3000)
})

test('Uploading multiple files', async({page}) => {
await page.goto('https://testautomationpractice.blogspot.com/')

await page.locator('#multipleFileInput').scrollIntoViewIfNeeded()
await page.locator('#multipleFilesInput').setInputFiles([(path.join(__dirname, '../pw script.txt')),(path.join(__dirname,'../hadlingweblement.txt'))])
await page.waitForTimeout(3000)
await page.getByRole('button',{name:'Upload Multiple File'}).click()

const status= await page.locator('#multipleFileStatus').textContent()

expect(status).toContain('Multiple file selected')
await page.waitForTimeout(3000)
})