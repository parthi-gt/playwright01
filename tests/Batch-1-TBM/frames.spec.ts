import { test, expect } from "@playwright/test";

test("Test InputBox", async ({ page }) => {
  await page.goto("https://ui.vision/demo/webtest/frames/");

  // Total frames (synchronous call — no await needed)
  const allFrames = page.frames();
  console.log("No of frames:", allFrames.length);

  // Target the frame that actually contains the input (frame_1.html)
  const frame1 = page.frameLocator('frame[src="frame_1.html"]');
  await frame1.locator("[name='mytext1']").fill("Hello");



  await page.waitForTimeout(5000);

  // Assert the fill actually worked
  await expect(frame1.locator("[name='mytext1']")).toHaveValue("Hello");
});