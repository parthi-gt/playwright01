import{test,expect,Locator} from "@playwright/test"

test ("Test InputBox", async ({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#hide-textbox").click();
await page.waitForTimeout(3000);
await expect(page.locator("#displayed-text")).toBeHidden();
await page.waitForTimeout(3000);







})