import excel from 'exceljs'
import { test, expect } from '@playwright/test';

test('fetch data', async ({ page }) => {
const book = new excel.Workbook()
await book.xlsx.readFile('./testdata/data.xlsx')
const sheet=await book.getWorksheet('Sheet1')!
const data=await sheet.getRow(1).getCell(1).toString()// instead of toString() we can also use value. 
console.log(data)
expect(data).toBe('kavita')
});

test('write data', async ({ page }) => {

const book=new excel.Workbook()
await book.xlsx.readFile('./testdata/data.xlsx')
const sheet= book.addWorksheet('new1Sheet')
sheet.getRow(5).getCell(5).value='Playwright'
await book.xlsx.writeFile('./testdata/data.xlsx')
});   

test.only('write multiple data', async ({ page }) => {

const book=new excel.Workbook()
await book.xlsx.readFile('./testdata/data.xlsx')
const sheet= book.addWorksheet('new1Sheet')


// Sample data to write
const data = ['Playwright', 'Cypress', 'Selenium', 'Puppeteer'];

for (let i = 0; i < data.length; i++) {
  sheet.getRow(5 + i).getCell(5).value = data[i]; // Row 5,6,7... Cell 5 (Column E)
}
await book.xlsx.writeFile('./testdata/data.xlsx')
}); 