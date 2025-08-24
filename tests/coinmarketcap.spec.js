// tests/coinmarketcap.spec.js
const { test, expect } = require('@playwright/test');

test('Bitcoin має бути на першому місці і коштувати більше ніж 100,000', async ({ page }) => {
  await page.goto('https://coinmarketcap.com/uk/');

  // Якщо є банер з cookies – закриваємо його
  const cookieBtn = page.locator('button:has-text("Прийняти всі cookies")');
  if (await cookieBtn.isVisible()) {
    await cookieBtn.click();
  }

  // Чекаємо, поки таблиця криптовалют завантажиться
  await page.waitForSelector('tbody tr');

  // Перший рядок таблиці
  const firstRow = page.locator('tbody tr').first();

  // Назва криптовалюти
  const name = await firstRow.locator('td:nth-child(3)').innerText();
  expect(name).toMatch(/BTC/i);

  // Ціна (пробуємо знайти будь-який елемент у 4-й колонці)
  const priceText = await firstRow.locator('td:nth-child(4)').innerText();

  // Видаляємо зайві символи (₴, $, коми, пробіли)
  const price = parseFloat(priceText.replace(/[^\d.]/g, ''));

  console.log(`Знайдено ціну BTC: ${price}`);

  // Перевірка > 100000
  expect(price).toBeGreaterThan(100000);
});
