import {test, expect} from "@playwright/test";

test('savage what they named us', async({page}) =>{
    test.setTimeout(120000);
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator('input#username').fill('student');
    await page.locator('input#password').fill('Password123');
   await page.getByRole("button", {name: "Submit"}).click();
   await expect(page.getByText('Logged In Successfully')).toBeVisible();
   await expect(page.locator('a.wp-block-button__link')).toBeVisible();

});

test('be something', async({page}) =>{
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator('input#username').fill('student');
    await page.locator('input#password').fill('hainaPassword');
   await page.getByRole("button", {name: "Submit"}).click();
   await expect(page.locator('div#error')).toContainText('Your password is invalid!');

});

test('no wee for serious days morningss', async({page}) =>{
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.locator('input#username').fill('stukabuda');
    await page.locator('input#password').fill('Password123');
   await page.getByRole("button", {name: "Submit"}).click();
    await expect(page.locator('div#error')).toContainText('Your username is invalid!');
})