import { test, expect, Page } from "@playwright/test"

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard", { waitUntil: "domcontentloaded" })
    await page.getByText("Forms", { exact: true }).click()
    await page.getByText("Datepicker").click()
})

async function pickDateFromToday(page: Page, daysFromToday: number) {
    const date = new Date() //today: Nov 24, 2026
    date.setDate(date.getDate() + daysFromToday) //Aug 16, 2026  (24)

    const day = date.getDate().toString()
    const year = date.getFullYear()  //2026
    const longMonth = date.toLocaleString("en-US", { month: "long" }) //August
    const shortMonth = date.toLocaleString("en-US", { month: "short" })  //Aug

    const expectedHeader = `${longMonth} ${year}` // August 2026
    const expectedValue = `${shortMonth} ${day}, ${year}`  // Aug 16, 2026

    //Open the calendar
    const input = page.getByPlaceholder("Form Picker")
    await input.click()

//Ternary Operator
    const arrow = daysFromToday < 0 ? "chevron-left" : "chevron-right"
    const header = page.locator("nb-calendar-view-mode")

    //Click the arrow until the right month shows
    for (let i = 0; i < 24; i++) {
        const text = (await header.textContent()) ?? ""
        if (text.includes(expectedHeader)) break
        // Scope to the calendar: the sidebar menu also has chevron icons
        await page.locator("nb-calendar-pageable-navigation").locator(`[data-name="${arrow}"]`).click()
    }

    await page.locator(".day-cell:not(.bounding-month)").getByText(day, { exact: true }).click()
    await expect(input).toHaveValue(expectedValue)
}

test("100 days before", async ({ page }) => {
    await pickDateFromToday(page, -100)
})

test("100 days after", async ({ page }) => {
    await pickDateFromToday(page, 100)
})