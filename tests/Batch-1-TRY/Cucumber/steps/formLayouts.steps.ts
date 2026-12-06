import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When, Then } = createBdd(test);

When('I fill the grid email with {string}', async ({ pm }, email: string) => {
  await pm.onFormLayoutsPage().fillGridEmail(email);
});

When('I clear the grid email', async ({ pm }) => {
  await pm.onFormLayoutsPage().clearGridEmail();
});

When('I type the grid email {string} slowly', async ({ pm }, email: string) => {
  await pm.onFormLayoutsPage().typeGridEmailSlowly(email);
});

Then('the grid email should be {string}', async ({ pm }, email: string) => {
  await pm.onFormLayoutsPage().verifyGridEmailValue(email);
});

When('I select the grid radio {string}', async ({ pm }, option: string) => {
  await pm.onFormLayoutsPage().selectGridRadio(option);
});

Then('the grid radio {string} should be checked', async ({ pm }, option: string) => {
  await pm.onFormLayoutsPage().verifyGridRadioChecked(option);
});

Then('the grid radio {string} should not be checked', async ({ pm }, option: string) => {
  await pm.onFormLayoutsPage().verifyGridRadioNotChecked(option);
});
