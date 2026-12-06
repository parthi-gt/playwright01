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
  // The calendar opens on the current month, so build the expected value from today's date
  const today = new Date();
  const month = today.toLocaleString("en-US", { month: "short" });
  await expect(calenderInputField).toHaveValue(`${month} 2, ${today.getFullYear()}`);
});
