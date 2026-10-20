import { createBdd } from 'playwright-bdd';

import { test, expect } from '../fixtures';
import { LoginPage } from '../../Page/LoginPage';
import { HomePage } from '../../Page/HomePage';
import { CartPage } from '../../Page/CartPage';
import { SignUpPage } from '../../Page/SignUpPage';

const { Given, When, Then } = createBdd(test);

const baseUrl = 'https://www.demoblaze.com/index.html';

Given('I am on the Demoblaze home page', async ({ page }) => {
  await page.goto(baseUrl);
});

When('I sign up with a new random username and password {string}', async ({ page, scenarioContext }, password: string) => {
  const signUpPage = new SignUpPage(page);
  const username = `pavan_${Date.now()}`;

  scenarioContext.alertMessage = await signUpPage.signUp(username, password);
});

Then('the sign up alert should contain {string}', async ({ scenarioContext }, expectedText: string) => {
  expect(scenarioContext.alertMessage).toContain(expectedText);
});

Given('I have a signed up user', async ({ page, signedUpUser }) => {
  const signUpPage = new SignUpPage(page);
  signedUpUser.current = {
    username: `pavan_${Date.now()}`,
    password: 'Test@1234'
  };

  await signUpPage.signUp(signedUpUser.current.username, signedUpUser.current.password);
  await page.goto(baseUrl);
});

When('I log in with that user', async ({ page, signedUpUser }) => {
  expect(signedUpUser.current).toBeDefined();

  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login(signedUpUser.current!.username, signedUpUser.current!.password);
  await page.waitForTimeout(2000);
});

When('I add {string} to the cart', async ({ page }, productName: string) => {
  const homePage = new HomePage(page);
  await homePage.addProductToCart(productName);
  await page.waitForTimeout(1000);
});

When('I navigate to the cart', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigateToCart();
  const cartPage = new CartPage(page);
  await page.waitForTimeout(1000);
  await cartPage.waitForCartToLoad();
});

Then('{string} should be in the cart', async ({ page }, productName: string) => {
  const cartPage = new CartPage(page);
  const isProductInCart = await cartPage.isProductInCart(productName);
  expect(isProductInCart).toBe(true);
});

When('I remove {string} from the cart', async ({ page }, productName: string) => {
  const cartPage = new CartPage(page);
  const isProductInCart = await cartPage.isProductInCart(productName);
  if (isProductInCart) {
    await cartPage.removeProductFromCart(productName);
    await page.waitForTimeout(1000);
  }
});

Then('{string} should not be in the cart', async ({ page }, productName: string) => {
  const cartPage = new CartPage(page);
  const isProductInCart = await cartPage.isProductInCart(productName);
  expect(isProductInCart).not.toBe(true);
});
