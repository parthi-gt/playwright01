import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When, Then } = createBdd(test);

When('I hover over the {string} button', async ({ pm }, buttonName: string) => {
  await pm.onTooltipPage().hoverButton(buttonName);
});

Then('the tooltip should say {string}', async ({ pm }, text: string) => {
  await pm.onTooltipPage().verifyTooltipText(text);
});
