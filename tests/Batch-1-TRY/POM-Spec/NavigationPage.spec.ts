import { expect, test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'

let navigateTo: NavigationPage

test.beforeEach(async ({ page }) => {
    navigateTo = new NavigationPage(page)
    await navigateTo.openApp()
})

test.describe('Navigation page', () => {

    test('navigate to Form Layouts', async ({ page }) => {
        await navigateTo.formLayoutsPage()
        await expect(page.locator('nb-card', { hasText: 'Using the Grid' })).toBeVisible()
    })

    test('navigate to Datepicker', async ({ page }) => {
        await navigateTo.datepickerPage()
        await expect(page.getByPlaceholder('Form Picker')).toBeVisible()
    })

    test('navigate to Toastr', async ({ page }) => {
        await navigateTo.toastrPage()
        await expect(page.getByRole('checkbox', { name: 'Hide on click' })).toBeAttached()
    })

    test('navigate to Tooltip', async ({ page }) => {
        await navigateTo.tooltipPage()
        await expect(page.getByRole('button', { name: 'Top' })).toBeVisible()
    })

    test('navigate to Dialog', async ({ page }) => {
        await navigateTo.dialogPage()
        await expect(page.locator('[data-cy="esc-close-iframe"]')).toBeVisible()
    })

    test('navigate to Smart Table', async ({ page }) => {
        await navigateTo.smartTablePage()
        await expect(page.locator('tr', { hasText: 'mdo@gmail.com' })).toBeVisible()
    })

    test('navigate to Drag & Drop', async ({ page }) => {
        await navigateTo.dragDropPage()
        await expect(page.locator('#drop-list')).toBeVisible()
    })
})
