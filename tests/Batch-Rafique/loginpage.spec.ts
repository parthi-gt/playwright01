import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/login');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('jr@yopmail.com');
  await page.getByRole('textbox', { name: 'Email:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Test1234');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.locator('#add-to-cart-button-2').click();
  // Clicking with empty recipient fields shows a validation error. Wait for it: the site
  // ignores another Add to cart click while this request is still running.
  await expect(page.locator('#bar-notification')).toContainText('Enter valid recipient name');
  await page.getByRole('textbox', { name: 'Recipient\'s Name:' }).click();
  await page.getByRole('textbox', { name: 'Recipient\'s Name:' }).fill('Jeeva R');
  await page.getByRole('textbox', { name: 'Recipient\'s Name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Recipient\'s Email:' }).fill('jr@yopmail.com');
  await page.locator('#add-to-cart-button-2').click();
  // Add-to-cart is an AJAX call: wait for the success bar before opening the cart
  await expect(page.locator('#bar-notification')).toContainText('The product has been added to your');
  await page.getByRole('link', { name: /Shopping cart \(\d+\)/ }).click();
  await page.locator('#termsofservice').check();
  await page.getByRole('button', { name: 'Checkout' }).click();
  // Billing address
  await page.locator('#billing-buttons-container').getByRole('button', { name: 'Continue' }).click();
  // Payment method (shipping steps are skipped because a gift card is a virtual product)
  await page.getByRole('radio', { name: /Cash On Delivery \(COD\)/ }).check();
  await page.locator('#payment-method-buttons-container').getByRole('button', { name: 'Continue' }).click();
  // Payment information
  await expect(page.getByText('You will pay by COD')).toBeVisible();
  await page.locator('#payment-info-buttons-container').getByRole('button', { name: 'Continue' }).click();
  // Confirm order
  await page.locator('#confirm-order-buttons-container').getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByText('Your order has been successfully processed!')).toBeVisible();
});