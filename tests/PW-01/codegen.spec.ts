// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');
//   await page.getByRole('link', { name: 'IoT Dashboard' }).click();
//   await page.getByRole('link', { name: 'Forms' }).click();
//   await page.getByRole('link', { name: 'Form Layouts' }).click();
//   await page.getByTestId('inputEmail1').click();
//   await page.getByTestId('inputEmail1').fill('testuser');
//   await page.getByTestId('inputEmail1').click();
//   await page.locator('#inputPassword2').click();
//   await page.locator('#inputPassword2').fill('123456');
//   await page.waitForTimeout(5000)
//   await page.locator('.inner-circle').first().click();
//   await page.waitForTimeout(5000)
//   await page.locator('nb-radio:nth-child(2) > label > .inner-circle').click();
//   await page.locator('.inner-circle').first().click();
//   await page.locator('nb-card').filter({ hasText: 'Using the' }).getByRole('button').click();
//   await page.getByRole('textbox', { name: 'Email address' }).click();
//   await page.getByRole('textbox', { name: 'Email address' }).fill('testuser123');
//   await page.getByRole('textbox', { name: 'Email address' }).press('Shift+CapsLock');
//   await page.getByRole('textbox', { name: 'Email address' }).fill('testuser123@TEST');
//   await page.getByRole('textbox', { name: 'Email address' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Email address' }).fill('testuser123@TEST.com');
//   await page.locator('#exampleInputPassword1').click();
//   await page.locator('#exampleInputPassword1').fill('4567898');
//   await page.locator('.form-group > .status-basic > .label > .custom-checkbox').click();
//   await page.locator('nb-card').filter({ hasText: 'Basic formEmail' }).getByRole('button').click();
//   await page.getByRole('link', { name: 'Datepicker' }).click();
//   await page.getByRole('textbox', { name: 'Form Picker' }).click();
//   await page.getByRole('button').nth(4).click();
//   await page.getByRole('button').nth(4).click();
//   await page.getByRole('button').nth(4).click();
//   await page.getByRole('button').nth(4).click();
//   await page.getByRole('button').nth(3).click();
//   await page.getByText('22').click();
//   await page.waitForTimeout(5000)
//   await page.getByRole('link', { name: 'Modal & Overlays' }).click();
//   await page.getByRole('link', { name: 'Modal & Overlays' }).click();
//   await page.getByRole('link', { name: 'Extra Components' }).click();
//   await page.getByRole('link', { name: 'Extra Components' }).click();
//   await page.getByRole('link', { name: 'Modal & Overlays' }).click();
//   await page.getByRole('link', { name: 'Dialog' }).click();
//   await page.waitForTimeout(5000)
//   await page.locator('iframe').contentFrame().getByRole('button', { name: 'Open Dialog with esc close' }).click();
//   await page.getByRole('button', { name: 'Dismiss Dialog' }).click();
//   await page.getByRole('button', { name: 'Open with delay 3 seconds' }).click();
//   await page.getByRole('button', { name: 'Open with delay 10 seconds' }).click();
//   await page.getByRole('button', { name: 'OK' }).click();
//   await page.getByRole('button', { name: 'OK' }).click();
//   await expect(page.locator('ngx-dialog')).toContainText('Open Dialog');
//   await expect(page.getByText('Open Dialog With Delay')).toBeVisible();
// });



import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  await page.locator('label').filter({ hasText: 'Radio1' }).getByRole('radio').check();
  await page.locator('label').filter({ hasText: 'Radio2' }).getByRole('radio').check();
  await page.locator('label').filter({ hasText: 'Radio3' }).getByRole('radio').check();
  await page.getByRole('textbox', { name: 'Type to Select Countries' }).click();
  await page.getByRole('textbox', { name: 'Type to Select Countries' }).fill('thrttgrgrtg4');
  await page.locator('#dropdown-class-example').selectOption('option1');
  await page.locator('#dropdown-class-example').selectOption('option3');
  await page.locator('#checkBoxOption1').check();
  await page.locator('#checkBoxOption2').check();
  await page.locator('#checkBoxOption3').check();
  await page.locator('#checkBoxOption2').uncheck();
  await page.locator('#checkBoxOption2').check();
  await page.getByRole('cell', { name: 'Selenium Webdriver with Java' }).click();
  await page.getByRole('cell', { name: 'Selenium Webdriver with Java' }).click();
  await expect(page.getByRole('cell', { name: 'Selenium Webdriver with Java' })).toBeVisible();
  await page.getByRole('cell', { name: '33' }).click();
  await page.getByRole('cell', { name: 'Chennai' }).nth(3).click();
  await page.getByRole('cell', { name: 'Kolkata' }).click();
  await page.locator('iframe[name="iframe-name"]').contentFrame().getByRole('link', { name: 'Courses', exact: true }).click();
  await page.getByText('iFrame Example').click();
  await page.getByRole('link', { name: 'Dummy Content for Testing.' }).nth(3).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open Tab' }).click();
  const page1 = await page1Promise;
});