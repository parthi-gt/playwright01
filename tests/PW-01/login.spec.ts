import {test,expect} from "@playwright/test"

test("launch browser",async ({page})=>{
    await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard",{ waitUntil:"domcontentloaded",})


    await page.getByText("Forms",{exact:true}).click()
    await page.waitForTimeout(5000)
    await expect(page.getByText("Form Layouts",{exact:true})).toBeVisible()
    await page.waitForTimeout(5000)
    await page.getByText("Form Layouts",{exact:true}).click()
    await page.waitForTimeout(5000)

    await expect(page.locator("#inputEmail1")).toBeVisible()
    await page.locator("#inputEmail1").fill("test@example.com")
    

    await expect(page.locator("#inputPassword2")).toBeVisible()
    await page.locator("#inputPassword2").fill("2210")


await page.getByLabel("Option 1").check({force:true})
await page.waitForTimeout(2000)

await page.getByRole("radio",{name: "Option 2"}).check({force:true})
await page.waitForTimeout(2000)

await page.getByRole("button",{name: "Sign in"}).first().click()

})