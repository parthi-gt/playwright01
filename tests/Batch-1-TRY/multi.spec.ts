import { test, expect } from "@playwright/test";

test("multiple tabs", async ({ page, context }) => {
  const url = "https://playground.bondaracademy.com/pages/iot-dashboard";

  await page.goto(url);

  const [newTab] = await Promise.all([
    context.waitForEvent("page"),
    page.evaluate((targetUrl) => window.open(targetUrl, "_blank"), url),
  ]);

  await newTab.waitForLoadState();
  expect(newTab.url()).toContain("bondaracademy");
  console.log("Total tabs:", context.pages().length);

  await newTab.close();
  await page.bringToFront();
});
