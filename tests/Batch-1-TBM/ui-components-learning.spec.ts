import { expect, test } from '@playwright/test'

// =====================================================
// HOOK 1: runs before every test in this file
// =====================================================
test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com')
})

// =====================================================
// GROUP: Form Layouts page
// =====================================================
test.describe('Form Layouts page', () => {

    // =====================================================
    // HOOK 2: runs before every test inside this describe
    // =====================================================
    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    // =====================================================
    // ANNOTATION / TAGS: @smoke, @fields
    // This is how we mark the test.
    // =====================================================
    test('Input fields', { tag: ['@smoke', '@fields'] }, async ({ page }, testInfo) => {
        if (testInfo.retry) {
            // clean test data if test is retried
        }

        const usingTheGridEmailInput = page.locator('nb-card', { hasText: "Using the Grid" })
            .getByRole('textbox', { name: "Email" })

        await usingTheGridEmailInput.fill('test@test.com')
        await usingTheGridEmailInput.clear()
        await usingTheGridEmailInput.pressSequentially('test2@test.com', { delay: 500 })

        const inputValue = await usingTheGridEmailInput.inputValue()
        console.log('Input value:', inputValue)

        await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')
        await expect(usingTheGridEmailInput).toHaveValue(/test.com/)
    })

    // =====================================================
    // ANNOTATION / TAGS: @smoke, @radio
    // =====================================================
    test('radio buttons', { tag: ['@smoke', '@radio'] }, async ({ page }) => {
        const usingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })

        await usingTheGridForm.getByRole('radio', { name: "Option 2" }).check({ force: true })
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 2" })).toBeChecked()
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 1" })).not.toBeChecked()

        await usingTheGridForm.getByRole('radio', { name: "Option 1" }).check({ force: true })
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 1" })).toBeChecked()
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 2" })).not.toBeChecked()
    })
})

// =====================================================
// This is another normal test without tags or group hooks.
// =====================================================
test('checkboxes', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()

    await page.getByRole('checkbox', { name: 'Hide on click' }).uncheck({ force: true })

    const allBoxes = page.getByRole('checkbox')
    for (const box of await allBoxes.all()) {
        await box.check({ force: true })
        await expect(box).toBeChecked()
    }
})
