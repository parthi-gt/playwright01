import { test, expect } from "@playwright/test";
test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });

  await page.getByText("Modal & Overlays", { exact: true }).click();
  await page.waitForTimeout(5000);
  await page.getByText("Toastr", { exact: true }).click();
  await page.waitForTimeout(5000);
  await page.getByRole('checkbox',{ name: 'Hide on click'}).uncheck({force: true})
  await page.waitForTimeout(5000);
});
