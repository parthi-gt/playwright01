import { test, expect, Page } from "@playwright/test"

// Opens the calendar, moves to the right month, clicks the day and checks the input value
async function pickDate(page: Page, daysFromToday: number) {
    const date = new Date()
    date.setDate(date.getDate() + daysFromToday)
    const day = date.getDate().toString()
    const month = date.toLocaleString("en-US", { month: "short" })
    const longMonth = date.toLocaleString("en-US", { month: "long" })
    const expectedHeader = `${longMonth} ${date.getFullYear()}`

    const calenderInputField = page.getByPlaceholder("Form Picker")
    await calenderInputField.click()

    // The date may be in another month, so click the arrow until the header matches
    const arrow = daysFromToday < 0 ? "chevron-left" : "chevron-right"
    const header = page.locator("nb-calendar-view-mode")
    for (let i = 0; i < 24; i++) {
        if (((await header.textContent()) ?? "").includes(expectedHeader)) break
        await page.locator("nb-calendar-pageable-navigation").locator(`[data-name="${arrow}"]`).click()
    }

    await page.locator(".day-cell:not(.bounding-month)").getByText(day, { exact: true }).click()
    await expect(calenderInputField).toHaveValue(`${month} ${day}, ${date.getFullYear()}`)
}

test("select 10 days before and 10 days after", async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", { waitUntil: "domcontentloaded" })

    await page.getByText("Forms", { exact: true }).click()
    await page.getByText("Datepicker").click()

    // 10 days before
    await pickDate(page, -10)

    // 10 days after
    await pickDate(page, 10)
})
