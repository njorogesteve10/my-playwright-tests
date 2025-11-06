import { test, expect } from "@playwright/test";

test('validating frontend ui and backend info', async ({ page }) => {
  const expectedData = {
    pizzaName: 'gutusfam'
  };

  await page.goto('https://quickpizza.grafana.com/');
  await page.locator('div.w-9.h-5.bg-gray-200.rounded-full.peer').click();
  await page.locator('input#default-checkbox').click();
  await page.locator('input#pizza-name').fill(expectedData.pizzaName);

  const [request, response] = await Promise.all([
    page.waitForRequest(req =>
      req.url().includes('api/pizza') && req.method() === 'POST'
    ),
    page.waitForResponse(res =>
      res.url().includes('api/pizza') && res.status() === 200
    ),
    page.locator("button[name='pizza-please']").click()
  ]);

  const parsedRequest = request.postDataJSON();
  const backendData = await response.json();

  // ✅ Match correct keys from request and backend
  expect(parsedRequest.customName).toBe(expectedData.pizzaName);
  expect(backendData.pizza.name).toBe(expectedData.pizzaName);
});
