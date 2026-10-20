import{test,expect,Locator} from "@playwright/test"

test ("Test InputBox", async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");



// await page.getByPlaceholder('Username').fill('standard_user');
// const textbox:Locator=page.locator('#password');
// await textbox.fill("secret_sauce");
// await page.getByRole('button', { name: 'Login' }).click();
// await page.getByText('Products').isVisible();
// await page.getByTestId('remove-sauce-labs-backpack').click();
// await page.getByTitle('Sauce Labs Backpack').click();
// await page.getByAltText('logo').click();


//await page.getByText('.dropbtn').hover();
//await page.getByLabel('Email:').fill('usa@wk.com');

// const textbox:Locator=page.locator('.dropbtn');

// await page.waitForTimeout(5000);

await page.locator('.dropbtn').hover();

await page.waitForTimeout(5000);
})