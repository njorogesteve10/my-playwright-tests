import fs from 'fs';
import Papa from 'papaparse';
import {faker} from '@faker-js/faker';
import { test, expect } from '@playwright/test';

test.use({ storageState: 'user.json' });

// Read and parse CSV file
const csvData = fs.readFileSync('data.csv', 'utf-8');
const parsed = Papa.parse(csvData, { header: true });
const data = parsed.data.filter(row => row.fname && row.fname.trim() !== ''); // ✅ correct filtering

// console.log('Parsed CSV Data:', data);

test('using sources to fill data dynamically', async ({ page }) => {
  test.setTimeout(120000);

  // For example, use the first record
  const filedata = data[0]; // ✅ pick first row or loop later

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByRole('button', { name: 'add' }).click();
  await page.waitForURL('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/addCandidate');

  await page.getByPlaceholder('First Name').fill(filedata.fname); // ✅ now a string
  await page.getByPlaceholder('Middle Name').fill(filedata.mname);
  await page.getByPlaceholder('Last Name').fill(filedata.lname);
  await page.locator('i.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').click();
  await page.getByText("Junior Account Assistant").click();
    await page.getByPlaceholder('Type here').first().fill(filedata.email);
    await page.getByPlaceholder('Type here').nth(2).fill(filedata.contact);

    const randmwords = faker.word.words(4);
    const randmmessages = faker.lorem.sentences(2)
    await page.getByPlaceholder('Enter comma seperated words...').fill(randmwords);
    await page.locator('textarea.oxd-textarea.oxd-textarea--active.oxd-textarea--resize-vertical').fill(randmmessages);
    await page.locator('.oxd-icon.bi-check.oxd-checkbox-input-icon').click();
    await page.getByRole("button", {name:"Save"})
});
