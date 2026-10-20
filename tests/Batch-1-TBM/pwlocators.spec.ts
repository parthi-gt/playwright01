import { test, expect, Locator } from '@playwright/test';

test("Verify LOGO", async ({ page }) => {
  await page.goto("https://demo.nopcommerce.com/");

  const registerLink: Locator = page.getByRole("link", { name: "Register" });
  await expect(registerLink).toBeVisible();

  const text: Locator = page.getByText("Welcome to our store");
  await expect(text).toBeVisible();

  // await expect(page.getByText(/our/)).toBeVisible();

  await registerLink.click();
  await expect(page.getByRole("heading", { name: 'Register' })).toBeVisible();

  // await page.getByLabel('First name:').type("John"); // .type() is deprecated, use .fill()

  await page.getByLabel('First name:').fill('John');
  await page.getByLabel('Last name:').fill('Kennedy');
  await page.getByLabel('Email:').fill('usa@wk.com');

  await page.getByPlaceholder('Search store').fill('Mobile'); 
});