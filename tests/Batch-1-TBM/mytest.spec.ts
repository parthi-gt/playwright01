import { test, expect } from '@playwright/test';

test("Verify Page Title", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveTitle("Automation Testing Practice");
});