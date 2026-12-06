import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When, Then } = createBdd(test);

When('I uncheck the {string} checkbox', async ({ pm }, name: string) => {
  await pm.onToastrPage().uncheckCheckbox(name);
});

Then('I can check every checkbox', async ({ pm }) => {
  await pm.onToastrPage().checkAllCheckboxesAndVerify();
});

When('I select toast type {string}', async ({ pm }, value: string) => {
  await pm.onToastrPage().selectToastType(value);
});

Then('the toast type should be {string}', async ({ pm }, value: string) => {
  await pm.onToastrPage().verifyToastType(value);
});

When('I select position {string}', async ({ pm }, position: string) => {
  await pm.onToastrPage().selectPosition(position);
});

Then('the position should be {string}', async ({ pm }, position: string) => {
  await pm.onToastrPage().verifyPosition(position);
});

Then('I can select every position option', async ({ pm }) => {
  await pm.onToastrPage().selectEachPositionAndVerify();
});
