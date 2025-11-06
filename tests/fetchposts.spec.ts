import { test, expect } from "@playwright/test";

test('mock fetching posts successfully', async ({ page }) => {
  // Mock the GET /posts endpoint
  await page.route('**/posts', async (route) => {
    const mockedPosts = [
      { id: 1, title: 'Mocked gethia itnmaana', email: 'johnngethe@gmail.com' },
      { id: 2, title: 'ni wanaanana wakewkwa', email: 'biggiesmalllarge@gmail.com' },
    ];
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockedPosts),
    });
  });

  const eva = await page.evaluate(async()=>{
    const responsee = await fetch('https://example.com/posts')
    return responsee.json();

  })
  expect(eva[1].title).toBe('ni wanaanana wakewkwa');
});
