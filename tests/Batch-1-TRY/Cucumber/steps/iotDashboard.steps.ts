import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures';

const { When, Then } = createBdd(test);

When('I set the temperature gauge to cx {string} and cy {string}', async ({ pm }, cx: string, cy: string) => {
  await pm.onIotDashboardPage().setTemperatureGaugeByAttribute(cx, cy);
});

When('I drag the temperature gauge by {int} and {int}', async ({ pm }, offsetX: number, offsetY: number) => {
  await pm.onIotDashboardPage().dragTemperatureGauge(offsetX, offsetY);
});

Then('the temperature should contain {string}', async ({ pm }, value: string) => {
  await pm.onIotDashboardPage().verifyTemperatureContains(value);
});
