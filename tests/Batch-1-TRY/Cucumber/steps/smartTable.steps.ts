import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When, Then } = createBdd(test);

When('I delete the row {string} and accept the dialog {string}', async ({ pm }, text: string, message: string) => {
  await pm.onSmartTablePage().deleteRowAndAcceptDialog(text, message);
});

Then('the row {string} should not be visible', async ({ pm }, text: string) => {
  await pm.onSmartTablePage().verifyRowNotVisible(text);
});

When('I change the age of {string} to {string}', async ({ pm }, email: string, age: string) => {
  await pm.onSmartTablePage().editAgeByEmail(email, age);
});

Then('the age of {string} should be {string}', async ({ pm }, email: string, age: string) => {
  await pm.onSmartTablePage().verifyAgeByEmail(email, age);
});

When('I change the email of id {string} to {string}', async ({ pm }, id: string, email: string) => {
  await pm.onSmartTablePage().editEmailById(id, email);
});

Then('the email of id {string} should be {string}', async ({ pm }, id: string, email: string) => {
  await pm.onSmartTablePage().verifyEmailById(id, email);
});

When('I filter the table by age {string}', async ({ pm }, age: string) => {
  await pm.onSmartTablePage().filterByAge(age);
});

Then('every row should have age {string}', async ({ pm }, age: string) => {
  await pm.onSmartTablePage().verifyAllRowsHaveAge(age);
});

Then('the table should show no data', async ({ pm }) => {
  await pm.onSmartTablePage().verifyNoDataFound();
});
