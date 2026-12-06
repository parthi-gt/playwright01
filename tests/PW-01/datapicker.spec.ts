import {test,expect} from "@playwright/test"

test("launch browser",async ({page})=>{
    await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard",{ waitUntil:"domcontentloaded",})


    await page.getByText("Forms",{exact:true}).click()
    await  page.getByText("Datepicker").click()
    
    const calenderInputField = page.getByPlaceholder("Form Picker")
    await calenderInputField.click()
    await page.waitForTimeout(5000)
    await page.locator('.day-cell:not(.bounding-month)').getByText("2",{exact:true}).click()
    await page.waitForTimeout(5000)
await expect(calenderInputField).toHaveValue("Nov 2, 2026")
})