import { test, expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });

await page.getByText("Modal & Overlays").click();
await page.getByText("Tooltip").click();


await page.getByRole('button',{name:'Top'}).hover()
await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')
await page.waitForTimeout(5000);
})