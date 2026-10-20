import { test, expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });

  await page.getByText("Tables & Data").click();
  await page.getByText("Smart Table").click();
  await page.waitForTimeout(5000);

  //const a = 10

  const tableRowByEmail = page.getByRole("row", {
    name: "twitter@outlook.com",
  });
  await tableRowByEmail.locator(".nb-edit").click();
  await tableRowByEmail.getByPlaceholder("Age").fill("35");
  await tableRowByEmail.locator(".nb-checkmark").click();
  await page.waitForTimeout(5000);
  await expect(tableRowByEmail.locator("td").last()).toHaveText("35");
});
