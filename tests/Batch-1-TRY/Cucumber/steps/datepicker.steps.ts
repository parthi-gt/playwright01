import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When, Then } = createBdd(test);

When('I pick the date {int} days from today', async ({ pm, scenarioContext }, days: number) => {
  scenarioContext.expectedDate = await pm.onDatepickerPage().selectDateFromToday(days);
});

Then('the date field should show the picked date', async ({ pm, scenarioContext }) => {
  await pm.onDatepickerPage().verifySelectedDate(scenarioContext.expectedDate!);
});
