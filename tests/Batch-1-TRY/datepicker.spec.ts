import { test, expect } from "@playwright/test";
test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });

  await page.getByText("Forms").click();
  await page.getByText("Datepicker").click();
  await page.waitForTimeout(3000);

  const calenderInputField = page.getByPlaceholder("Form Picker");
  await calenderInputField.click();
  await page.waitForTimeout(3000);
  await page.locator('.day-cell:not(.bounding-month)').getByText("2",{exact: true}).click();
  await page.waitForTimeout(3000);
  await expect(calenderInputField).toHaveValue("Oct 2, 2026");
});
