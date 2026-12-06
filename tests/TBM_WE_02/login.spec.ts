export {};
import { test, expect } from "@playwright/test";

test("login page", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");

  await page.getByText("Forms").click();
  await page.getByText("Form Layouts", { exact: true }).click();
  await page.locator("#inputEmail1").fill("test@us.com");
  await page.locator("#inputPassword2").fill("pass2210");
  await page.getByRole("button", { name: "Sign in" }).first().click();
  await page.waitForTimeout(3000);
});
//radio button
test("login page2", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");

  const Forms = page.getByText("Forms");
  const formlayouts = page.getByText("Form Layouts", { exact: true });
  const email1 = page.locator("#inputEmail1");
  const password1 = page.locator("#inputPassword2");
  const singin1 = page.getByRole("button", { name: "Sign in" }).first();
  const option1 = page.getByLabel("Option 1");
  const option2 = page.getByLabel("Option 2");

  await Forms.click();
  await expect(formlayouts).toBeVisible;
  await page.waitForTimeout(3000);
  await formlayouts.click();
  await email1.fill("test@us.com");
  await password1.fill("pass1234!");
  if (!(await option1.isChecked())) {
    await option1.check({ force: true });
  }
  await option2.check({ force: true });
  await page.waitForTimeout(3000);
  await singin1.click();
});

//smart table
export{}
test("login page3", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");
  await page.getByText("Tables & Data").click();
  await page.getByText("Smart Table", { exact: true }).click();

  const tablebyemail = await page.getByRole("row", {
    name: "twitter@outlook.com",
  });
  await tablebyemail.locator(".nb-edit").click();
  await page.waitForTimeout(3000);
  await tablebyemail.getByPlaceholder("Age").fill("25");
  await tablebyemail.locator(".nb-checkmark").click();
  await expect(tablebyemail.locator("td").last()).toHaveText("25");
  await page.waitForTimeout(3000);
});


//dropdown
test("dropdown", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");

  await page.getByText("Modal & Overlays").click();
  await page.getByText("Toastr", { exact: true }).click();
  await page.waitForTimeout(3000);

  //custom dropdown

  const select= page.locator('nb-select').nth(1)
  await select.click()
await page.locator('nb-option').getByText('bottom-start',{exact:true}).click()
await expect(select).toContainText('bottom-start')
await page.waitForTimeout(3000);

//native dropdown
const type=page.locator('select')
//await type.selectOption({label:'info'})
//await type.selectOption({index:2})
await type.selectOption('info')
await expect(type.locator('option:checked')).toHaveText('info') // verify
await page.waitForTimeout(3000);
})


//checkbox
test("checkbox", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");

  await page.getByText("Modal & Overlays").click();
  await page.getByText("Toastr", { exact: true }).click();
  await page.waitForTimeout(3000);

  //checkbox:1 "Hide on click"
await expect(page.getByRole("checkbox",{name:'Hide on click'})).toBeChecked()
await page.getByRole("checkbox",{name:'Hide on click'}).uncheck({force:true})
await expect(page.getByRole("checkbox",{name:'Hide on click'})).not.toBeChecked()
await page.waitForTimeout(3000);

//checkbox-2 "Prevent arising of duplicate toast"

await expect(page.getByRole("checkbox",{name:'Prevent arising of duplicate toast'})).not.toBeChecked()
await page.getByRole("checkbox",{name:'Prevent arising of duplicate toast'}).check({force:true})
await expect(page.getByRole("checkbox",{name:'Prevent arising of duplicate toast'})).toBeChecked()
await page.waitForTimeout(3000);

//checkbox-3

await expect(page.getByRole("checkbox",{name:'Show toast with icon'})).toBeChecked()
await page.waitForTimeout(3000);
})

//hover
test("hover", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");

  await page.getByText("Modal & Overlays").click();
  await page.getByText("Tooltip", { exact: true }).click();
  await page.waitForTimeout(3000);

  await page.getByRole('button',{name:"Top"}).hover()
  await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')
await page.waitForTimeout(3000);
})

//frame
test.only("frame", async ({ page }) => {
  // Go straight to the Dialog page: on mobile screens the sidebar menu
  // ("Modal & Overlays" > "Dialog") is hidden, so clicking it times out
  await page.goto("https://playground.bondaracademy.com/pages/modal-overlays/dialog");

 const frameLocator=page.frameLocator('[data-cy="esc-close-iframe"]')
await frameLocator.getByRole("button",{name:'Open Dialog with esc close'}).click()
// The button is in the iframe, but the dialog opens on the main page
await expect(page.locator("nb-dialog-container")).toBeVisible()
// WebKit (Safari) keeps keyboard focus inside the iframe, so Escape never reaches
// the dialog. Click the dialog header first to move focus to the main page.
await page.locator("nb-dialog-container nb-card-header").click()
await page.keyboard.press("Escape")
await expect(page.locator("nb-dialog-container")).toHaveCount(0)
  await page.waitForTimeout(3000);


//page.on('dialog',dialog=>dialog.dismiss())
//page.on('dialog',dialog=>dialog.accept())
})