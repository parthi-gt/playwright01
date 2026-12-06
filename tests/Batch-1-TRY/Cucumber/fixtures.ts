import { test as base } from 'playwright-bdd';
import { PageManager } from '../POM/Page/PageManager';

// Fixtures shared by every step file:
// - pm: one PageManager per scenario, so steps can reach every page object
// - scenarioContext: a place to pass values between steps in the same scenario
export const test = base.extend<{
  pm: PageManager;
  scenarioContext: { expectedDate?: string };
}>({
  pm: async ({ page }, use) => {
    await use(new PageManager(page));
  },
  scenarioContext: async ({}, use) => {
    await use({});
  }
});

export { expect } from '@playwright/test';
