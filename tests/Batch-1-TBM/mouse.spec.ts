import{test,expect,Locator} from "@playwright/test"

test ("Test InputBox", async ({page})=>{

await page.goto("https://testautomationpractice.blogspot.com//");
// //to click on ok
// page.on('dialog',dialog => dialog.accept());

await page.locator('.dropbtn').hover();

//Popup dialog
await page.locator('#confirmBtn').click();

await page.waitForTimeout(3000);

// //to click on ok
// page.on('dialog',dialog => dialog.accept());

// //to click on cancel
page.on('dialog',dialog => dialog.dismiss());

await page.waitForTimeout(5000);

})