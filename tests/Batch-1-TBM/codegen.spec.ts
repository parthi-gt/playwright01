import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-GetBooking');
  await page.getByRole('link', { name: 'CreateBooking' }).click();
  await page.getByRole('link', { name: 'UpdateBooking', exact: true }).click();
  await page.getByRole('link', { name: 'PartialUpdateBooking' }).click();
  await page.getByRole('link', { name: 'DeleteBooking' }).click();
  await expect(page.getByText('delete', { exact: true })).toBeVisible();
  await page.locator('#api-Booking-DeleteBooking').getByRole('cell', { name: 'Cookie optional' }).click();
});