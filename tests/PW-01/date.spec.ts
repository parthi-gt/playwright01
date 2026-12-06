import { test, expect } from "@playwright/test"

test("select 10 days before and 10 days after", async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", { waitUntil: "domcontentloaded" })

    await page.getByText("Forms", { exact: true }).click()
    await page.getByText("Datepicker").click()

    const calenderInputField = page.getByPlaceholder("Form Picker")

    // 10 days before
    let date = new Date()
    date.setDate(date.getDate() - 10)
    let day = date.getDate().toString()
    let month = date.toLocaleString("En-US", { month: "short" })

    await calenderInputField.click()
    await page.locator(".day-cell:not(.bounding-month)").getByText(day, { exact: true }).click()
    await expect(calenderInputField).toHaveValue(`${month} ${day}, ${date.getFullYear()}`)
await page.waitForTimeout(5000)

    // 10 days after
    date = new Date()
    date.setDate(date.getDate() + 100)
    day = date.getDate().toString()
    month = date.toLocaleString("En-US", { month: "short" })

    await calenderInputField.click()
    await page.locator(".day-cell:not(.bounding-month)").getByText(day, { exact: true }).click()
    await expect(calenderInputField).toHaveValue(`${month} ${day}, ${date.getFullYear()}`)
    await page.waitForTimeout(5000)
})