import { test, expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });

  await page.getByText("Forms", { exact: true }).click();
  await expect(page.getByText("Form Layouts", { exact: true })).toBeVisible();
  await page.getByText("Form Layouts", { exact: true }).click();
  await page.getByLabel("Option 1").check({force: true});
  await page.waitForTimeout(5000)
  await page.getByRole("radio", { name: "Option 2" }).check({force: true});
  await page.waitForTimeout(5000)
});
