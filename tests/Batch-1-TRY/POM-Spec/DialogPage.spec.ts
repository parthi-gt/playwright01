import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { DialogPage } from '../POM/Page/DialogPage'

let dialog: DialogPage

test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    dialog = new DialogPage(page)
    await navigateTo.openApp()
    await navigateTo.dialogPage()
})

test.describe('Dialog page', () => {

    test('iFrames', async () => {
        await dialog.openDialogWithEscCloseInFrame()
    })
})
