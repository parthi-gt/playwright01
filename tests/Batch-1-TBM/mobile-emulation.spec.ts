import { test, expect, devices } from '@playwright/test';
// test.use() applies a device profile to every test in this file
test.use({ ...devices['iPhone 13'] });
test('mobile nav collapses into hamburger on iPhone 13', async ({ page }) => {
await page.goto('https://en.m.wikipedia.org/wiki/Playwright_(software)');
// On real mobile widths, Wikipedia hides the full sidebar
// and shows a hamburger / menu button instead.
const menuButton = page.getByRole('button', { name: /menu/i });
await expect(menuButton).toBeVisible();
// Confirm the viewport really is phone-sized
const viewport = page.viewportSize();
expect(viewport?.width).toBeLessThan(500);
});
test('tablet shows wider layout on iPad Mini', async ({ browser }) => {
// Override the file-level device just for this test
const context = await browser.newContext({ ...devices['iPad Mini'] });
const page = await context.newPage();
await page.goto('https://en.wikipedia.org/wiki/Playwright_(software)');
const viewport = page.viewportSize();
expect(viewport?.width).toBeGreaterThan(700);
await context.close();
});