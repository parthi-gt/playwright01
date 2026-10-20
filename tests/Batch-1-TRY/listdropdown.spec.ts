import { test, expect } from "@playwright/test";
test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });

  await page.getByText("Modal & Overlays", { exact: true }).click();
  await page.waitForTimeout(3000);
  await page.getByText("Toastr", { exact: true }).click();
  await page.waitForTimeout(3000);

  await page
    .locator(".form-group", { hasText: "Toast type:" })
    .getByRole("combobox")
    .selectOption("warning");
  await page.waitForTimeout(3000);
  await expect(page.getByRole("combobox")).toHaveValue("warning");
  await page.waitForTimeout(3000);

  // custom select dropdown

  await page
    .locator(".form-group", { hasText: "Position:" })
    .locator("nb-select")
    .click();
  await page.waitForTimeout(3000);
  await page.getByRole("list").getByText("bottom-end").click();
  await page.waitForTimeout(3000);
});
