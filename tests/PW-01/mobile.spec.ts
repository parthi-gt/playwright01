import { test, expect } from '@playwright/test';

// The browser comes from the project in playwright.config.ts
// (chromium, firefox, webkit, Microsoft Edge, Google Chrome, mobile...).
test.describe('Cross-Browser Verification', () => {

  test('Login on SauceDemo', async ({ page }, testInfo) => {
    const project = testInfo.project.name;

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('.inventory_list')).toBeVisible();
    console.log(`${project} - Login Verified`);

   // await page.screenshot({ path: `screenshots/${project.replace(/\s+/g, '-')}.png` });
  });

});