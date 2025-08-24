// tests/example.spec.js
const { test, expect } = require('@playwright/test');

test('перевірка заголовка Google', async ({ page }) => {
  await page.goto('https://coinmarketcap.com/uk/');
  await expect(page).toHaveTitle(/coinmarketcap/);
});
