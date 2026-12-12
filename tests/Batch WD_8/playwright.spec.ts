import { test , expect} from '@playwright/test';

test("login page",async ({page})=>{
await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard")

await page.getByText("Forms").click()
await expect(page.getByText("Form Layouts")).toBeVisible()
await page.getByText("Form Layouts").click()
await page.locator("#inputEmail1").fill("test@KP.com")
await page.locator("#inputPassword2").fill("pass2210")
await page.getByRole("button",{name:"Sign in"}).nth(0).click() // 2nd--->.nth(1), 3rd--->.nth(2), last--->.last() .nth(-1)
await page.waitForTimeout(5000)
})