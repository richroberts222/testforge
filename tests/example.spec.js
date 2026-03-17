// Example Playwright test that opens a page in memory and verifies a heading is visible.
const { test, expect } = require('@playwright/test');

test('shows a sample heading', async ({ page }) => {
  // This keeps the example self-contained and avoids relying on external websites.
  await page.setContent('<main><h1>Hello Playwright</h1></main>');

  await expect(page.getByRole('heading', { name: 'Hello Playwright' })).toBeVisible();
});
