import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { DatepickerPage } from '../POM/Page/DatepickerPage'

let datepicker: DatepickerPage

test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    datepicker = new DatepickerPage(page)
    await navigateTo.openApp()
    await navigateTo.datepickerPage()
})

test.describe('Datepicker page', () => {

    test('datepicker', async () => {
        const expectedDate = await datepicker.selectDateFromToday(100)
        await datepicker.verifySelectedDate(expectedDate)
    })
})
