import { test, expect } from '@playwright/test';

test("Verify Page URL", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveURL(/testautomationpractice/);
});