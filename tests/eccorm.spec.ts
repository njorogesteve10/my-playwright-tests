import {test, expect} from "@playwright/test";

test('my ways carts', async({page}) => {
    test.setTimeout(120000);
    await page.goto('https://demoblaze.com/');
    await page.getByRole('link', {name:"Phones"}).click();
    await page.getByRole('link', {name:"Samsung galaxy s6"}).click();
     await page.locator('a.btn.btn-success.btn-lg').click();
     page.on('dialog', async dialog =>{
        console.log(`${dialog.message()}`)
        await dialog.accept()
     })
     await page.getByRole("link", {name:"Home"}).click();
     await page.getByRole("link", {name:"Laptops"}).click();
     await page.getByRole("link", {name:"Sony vaio i5"}).click();
    //  Add to cart
    await page.getByRole("link", {name:"Add to cart"}).click();
    try {
        const dialog = await page.waitForEvent('dialog', {timeout: 3000})
        console.log(`dialog appeared: ${dialog.message()}`);
        await dialog.accept();
    } catch (error) {
        console.log('No dialog appeared, continuing...');
    }
    await page.getByRole('link', { name: 'Cart', exact: true }).waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('link', { name: 'Cart', exact: true }).click();    
    await page.getByRole("link", {name:"Delete"}).first().click();
     await page.getByRole("button", {name:"Place Order"}).click();
     await page.getByLabel("Place Order").click();
    
})