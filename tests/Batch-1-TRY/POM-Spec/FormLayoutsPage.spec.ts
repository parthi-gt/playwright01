import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { FormLayoutsPage } from '../POM/Page/FormLayoutsPage'

let formLayouts: FormLayoutsPage

test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    formLayouts = new FormLayoutsPage(page)
    await navigateTo.openApp()
    await navigateTo.formLayoutsPage()
})

test.describe('Form Layouts page', () => {

    test('Input fields', { tag: ['@smoke', '@fields'] }, async () => {
        await formLayouts.fillGridEmail('test@test.com')
        await formLayouts.clearGridEmail()
        await formLayouts.typeGridEmailSlowly('test2@test.com')

        await formLayouts.verifyGridEmailValue('test2@test.com')
        await formLayouts.verifyGridEmailValue(/test.com/)
    })

    test('radio buttons', { tag: ['@smoke', '@radio'] }, async () => {
        await formLayouts.selectGridRadio('Option 2')
        await formLayouts.verifyGridRadioChecked('Option 2')
        await formLayouts.verifyGridRadioNotChecked('Option 1')

        await formLayouts.selectGridRadio('Option 1')
        await formLayouts.verifyGridRadioChecked('Option 1')
        await formLayouts.verifyGridRadioNotChecked('Option 2')
    })
})
