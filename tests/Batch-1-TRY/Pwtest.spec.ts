import { test, expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });

  await page.getByText("Forms", { exact: true }).click();
  await expect(page.getByText("Form Layouts", { exact: true })).toBeVisible();

  await page.getByText("Form Layouts", { exact: true }).click();
  await expect(page.locator("#inputEmail1")).toBeVisible();

  await page.locator("#inputEmail1").fill("test@example.com");
  await page.locator("#inputPassword2").fill("password123");

  await page.locator(".shape-rectangle").first().click();

  await expect(page).toHaveURL(/forms\/layouts/i);
});
