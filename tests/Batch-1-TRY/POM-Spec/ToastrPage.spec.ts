import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { ToastrPage } from '../POM/Page/ToastrPage'

let toastr: ToastrPage

test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    toastr = new ToastrPage(page)
    await navigateTo.openApp()
    await navigateTo.toastrPage()
})

test.describe('Toastr page', () => {

    test('checkboxes', async () => {
        await toastr.uncheckCheckbox('Hide on click')
        await toastr.checkAllCheckboxesAndVerify()
    })

    test('Lists and dropdowns', async () => {
        await toastr.selectToastType('info')
        await toastr.verifyToastType('info')

        await toastr.selectPosition('bottom-end')
        await toastr.verifyPosition('bottom-end')

        await toastr.selectEachPositionAndVerify()
    })
})
