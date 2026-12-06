import { test, expect, Locator } from '@playwright/test';

// demo.nopcommerce.com blocks automated browsers with a Cloudflare check,
// so this uses demowebshop.tricentis.com (also a nopCommerce store, same pages).
test("Verify LOGO", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  await expect(page.getByRole("img", { name: "Tricentis Demo Web Shop" })).toBeVisible();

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

  // On this site "Search store" is the box's default value, not a placeholder
  await page.locator('#small-searchterms').fill('Mobile');
});
