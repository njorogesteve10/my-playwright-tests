import {test, expect} from "@playwright/test";

test.use({storageState: 'user.json'})
test('confirm session', async({page}) =>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
await page.waitForLoadState('domcontentloaded');
test.setTimeout(120000);
await page.getByRole('link', {name:"admin"}).click();
const infor = await page.locator('[role = "row"]').first().textContent();
console.log(`infor : ${infor}`)              
})