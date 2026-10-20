// Input, checkbox,Radio button
// https://testautomationpractice.blogspot.com/

import{test,expect,Locator} from "@playwright/test"

test ("Test InputBox", async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

//textbox

const textbox:Locator=page.locator('#name');
await expect(textbox).toBeVisible();
await expect(textbox).toBeEnabled();
await textbox.fill("xyx");

const email:Locator=page.locator('#email');
await email.fill("wk@test.com");


//RadioButton

/*
check
tobechecked
uncheck
*/

const radio:Locator=page.locator('#female');
await radio.check();


//Checkbox

// const sundaycheckbox:Locator=page.getByLabel('sunday');
// await sundaycheckbox.check();
// await expect(sundaycheckbox).toBeChecked();


const dayCheckboxes = page.locator('#sunday'); // adjust selector to match just the day checkboxes
const boxes = await dayCheckboxes.all(); // now it's a real array of Locators

for (const checkbox of boxes) {
  if (await checkbox.isChecked()) 
    {
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  } 
  else 
    {
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }
}

//await page.locator('#country').selectOption('India');

await page.locator('#country').selectOption({value:'uk'});


//Multiselect or listbox
await page.locator('#colors').selectOption(['Red','Green','Yellow']);

await page.waitForTimeout(5000);
})
