import { test as base } from 'playwright-bdd';

export interface SignedUpUser {
  username: string;
  password: string;
}

export const test = base.extend<{
  signedUpUser: { current?: SignedUpUser };
  scenarioContext: { alertMessage?: string };
}>({
  signedUpUser: async ({}, use) => {
    await use({});
  },
  scenarioContext: async ({}, use) => {
    await use({});
  }
});

export { expect } from '@playwright/test';
