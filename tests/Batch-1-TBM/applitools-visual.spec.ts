import { test } from '@playwright/test';
import { Eyes, Target, ClassicRunner, BatchInfo } from '@applitools/eyes-playwright';

// Step 1: Create a runner - ClassicRunner runs checks locally against the same
// browser Playwright is already driving (no cloud rendering, faster for a quick check).
const runner = new ClassicRunner();
const batch = new BatchInfo('SauceDemo Visual Regression Suite - Classic Runner');

let eyes: Eyes;

test.describe('AI Visual Testing - SauceDemo Cart Flow with Applitools', () => {
  // Needs an Applitools key: set APPLITOOLS_API_KEY in your environment to run these
  test.skip(!process.env.APPLITOOLS_API_KEY, 'APPLITOOLS_API_KEY is not set');

  test.beforeEach(async ({ page }) => {
    // Step 2: Initialize Eyes and attach it to the Playwright page
    eyes = new Eyes(runner);
    eyes.setBatch(batch);
    eyes.setApiKey(process.env.APPLITOOLS_API_KEY!);

    await eyes.open(
      page,
      'SauceDemo App',          // App name shown in dashboard
      test.info().title,        // Test name shown in dashboard
      { width: 1280, height: 800 } // Baseline viewport size
    );
  });

  test('should visually validate the cart page after adding an item', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('.inventory_item').first().locator('button').click();
    await page.locator('.shopping_cart_link').click();

    // Step 3: AI-powered visual checkpoint of the cart page
    await eyes.check('Cart Page', Target.window().fully());
  });

  test('should visually validate the checkout information page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('.inventory_item').first().locator('button').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();

    await eyes.check('Checkout Information Page', Target.window().fully());
  });

  test.afterEach(async () => {
    // Step 4: Close Eyes and report results (pass/fail/new baseline) to the dashboard
    await eyes.closeAsync();
  });

  test.afterAll(async () => {
    // Step 5: Wait for all local checks to finish and print a dashboard link
    const results = await runner.getAllTestResults();
    console.log('Applitools Dashboard results (Classic runner):', results);
  });

});
