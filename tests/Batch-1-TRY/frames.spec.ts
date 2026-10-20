import { test, expect } from "@playwright/test";
test("launch browser", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", {
    waitUntil: "domcontentloaded",
  });
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Dialog").click();
  await page.waitForTimeout(3000);
  page.on("dialog", (dialog) => dialog.dismiss());

  const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]');
  await frameLocator
    .getByRole("button", { name: "Open Dialog with esc close" })
    .click();
  await page.waitForTimeout(3000);

  // page.on('dialog',dialog => dialog.dismiss());
  // await page.waitForTimeout(5000);
  //page.on('dialog',dialog => dialog.accept());
});
