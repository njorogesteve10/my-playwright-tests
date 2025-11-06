import { test, expect } from "@playwright/test";

test('mocking mastery', async ({ page }) => {

  page.on('request', request => {
    console.log(`➡️ ${request.method()} ${request.url()}`);
  });

  await page.route('**/login', async (route, request) => {
    // Ignore page navigation requests
    if (request.resourceType() === 'document') {
      return route.continue();
    }

    console.log(`🚦 Intercepted API: ${request.url()}`);

    const mockedResponse = {
      token: 'jognjunge',
      user: { id: 1, name: 'Moses', email: 'test@example.com' }
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockedResponse),
    });
  });

  await page.goto("https://automationexercise.com/login");

  await page.locator('input[data-qa="login-email"]').fill('johnte@gmail.com');
  await page.locator('input[data-qa="login-password"]').fill('skate');
  await page.getByRole("button", { name: 'Login' }).click();
});
