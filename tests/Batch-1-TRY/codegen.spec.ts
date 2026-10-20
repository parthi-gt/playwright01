// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');
//   await page.getByRole('link', { name: 'Forms' }).click();
//   await page.getByRole('link', { name: 'Form Layouts' }).click();
//   await page.getByTestId('inputEmail1').click();
//   await page.getByTestId('inputEmail1').fill('parthi@gmail.com');
//   await page.locator('#inputPassword2').click();
//   await page.locator('#inputPassword2').fill('parthi123');
//   await page.locator('.inner-circle').first().click();
//   await page.locator('nb-radio:nth-child(2) > label > .inner-circle').click();
//   await page.locator('nb-card').filter({ hasText: 'Using the' }).getByRole('button').click();
//   await page.getByRole('textbox', { name: 'Email address' }).click();
//   await page.getByRole('textbox', { name: 'Email address' }).fill('hai@hai.com');
//   await page.locator('#exampleInputPassword1').click();
//   await page.locator('#exampleInputPassword1').fill('uyvuyvu');
//   await page.locator('.form-group > .status-basic > .label > .custom-checkbox').click();
//   await page.locator('nb-card').filter({ hasText: 'Basic formEmail' }).getByRole('button').click();
//   await page.locator('nb-card').filter({ hasText: 'Basic formEmail' }).getByRole('button').click();
//   await expect(page.locator('nb-card').filter({ hasText: 'Basic formEmail' }).getByRole('button')).toBeVisible();
//   await page.locator('form').filter({ hasText: 'Remember meSubmit' }).getByRole('button').click();
//   await expect(page.locator('form').filter({ hasText: 'Remember meSubmit' }).getByRole('button')).toBeVisible();
//   await expect(page.locator('ngx-form-layouts')).toContainText('Submit');
// });


import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');
  await page.getByRole('link', { name: 'Tables & Data' }).click();
  await page.getByRole('link', { name: 'Smart Table' }).click();
  await page.locator('tr:nth-child(3) > .ng2-smart-actions > ng2-st-tbody-edit-delete > .ng2-smart-action.ng2-smart-action-edit-edit').click();
  await page.getByRole('cell', { name: '18' }).getByPlaceholder('Age').click();
  await page.getByRole('cell', { name: '18' }).getByPlaceholder('Age').fill('55');
  await page.locator('.ng2-smart-action.ng2-smart-action-edit-save').click();
  await page.locator('tr:nth-child(9) > .ng2-smart-actions > ng2-st-tbody-edit-delete > .ng2-smart-action.ng2-smart-action-edit-edit').click();
  await page.getByRole('cell', { name: '22' }).getByPlaceholder('Age').click();
  await page.getByRole('row', { name: '  9 Ruben Vardan @ruben' }).getByPlaceholder('First Name').click();
  await expect(page.getByRole('row', { name: '  9 Ruben Vardan @ruben' }).getByPlaceholder('First Name')).toBeVisible();
  await expect(page.locator('tbody')).toContainText('Sevan');
  await expect(page.locator('tbody')).toContainText('Smithhhhh');
});