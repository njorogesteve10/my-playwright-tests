import {test as setup, expect} from "@playwright/test";
 const authfile = 'user.json'

setup('authenticate n store', async({page}) =>{
    setup.setTimeout(120000)
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder("Username").fill(process.env.TEST_USERNAME!);
    await page.getByPlaceholder("Password").fill(process.env.TEST_PASSWORD!);
    await page.getByRole("button", {name:"Login"}).click();
   await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
   await page.context().storageState({path: authfile});
});