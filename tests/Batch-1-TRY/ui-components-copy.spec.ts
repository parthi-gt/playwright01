import { expect, test } from '@playwright/test'

// ==================================================================
// HIGHLIGHT: HOOK
// This runs before every test in this file.
// Purpose: open the app so every test starts from the same page.
// ==================================================================
test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com')
})

// ==================================================================
// HIGHLIGHT: GROUP / DESCRIBE
// This groups related tests together.
// ==================================================================
test.describe('Form Layouts page', () => {

    // ================================================================
    // HIGHLIGHT: HOOK INSIDE DESCRIBE
    // This runs before each test in this group.
    // Purpose: go to Forms -> Form Layouts for every test.
    // ================================================================
    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    // ================================================================
    // HIGHLIGHT: ANNOTATION / TAGS
    // Example: @smoke, @fields
    // These tags help to run/select only certain tests.
    // ================================================================
    test('Input fields', { tag: ['@smoke', '@fields'] }, async ({ page }, testInfo) => {
        // If the test is retried, we can reset/clean data if needed.
        if (testInfo.retry) {
            //clean test data
        }

        // Locate the email input within the "Using the Grid" card
        const usingTheGridEmailInput = page.locator('nb-card', { hasText: "Using the Grid" })
            .getByRole('textbox', { name: "Email" })

        // Fill the input with a value
        await usingTheGridEmailInput.fill('test@test.com')
        await usingTheGridEmailInput.clear()
        await usingTheGridEmailInput.pressSequentially('test2@test.com', { delay: 500 })

        // Read the current value from the input field
        const inputValue = await usingTheGridEmailInput.inputValue()

        // Assertions: check expected values
        await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')
        await expect(usingTheGridEmailInput).toHaveValue(/test.com/)
    })

    // ================================================================
    // HIGHLIGHT: ANNOTATION / TAGS
    // Example: @smoke, @radio
    // ================================================================
    test('radio buttons', { tag: ['@smoke', '@radio'] }, async ({ page }) => {
        const usingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })

        // Select Option 2 and validate
        await usingTheGridForm.getByRole('radio', { name: "Option 2" }).check({ force: true })
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 2" })).toBeChecked()
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 1" })).not.toBeChecked()

        // Select Option 1 and validate
        await usingTheGridForm.getByRole('radio', { name: "Option 1" }).check({ force: true })
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 1" })).toBeChecked()
        await expect(usingTheGridForm.getByRole('radio', { name: "Option 2" })).not.toBeChecked()
    })
})

// This test is outside the Form Layouts group
// It navigates to the Modal & Overlays > Toastr page.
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

// Another independent test for dropdowns
// Shows how to work with normal Select and custom nb-select dropdowns.
test('Lists and dropdowns', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()

    await page.locator('.form-group', { hasText: 'Toast type:' }).getByRole('combobox').selectOption('info')
    await expect(page.getByRole('combobox')).toHaveValue('info')

    await page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select').click()
    await page.locator('nb-option', { hasText: "bottom-end" }).click()
    await expect(page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select')).toHaveText('bottom-end')

    const positionDropDownField = page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select')
    await positionDropDownField.click()
    const allListValues = await page.locator('nb-option').allTextContents()
    for (const listValue of allListValues) {
        await page.locator('nb-option', { hasText: listValue }).click()
        await expect(positionDropDownField).toHaveText(listValue)
        await positionDropDownField.click()
    }
})

// Tooltip test
// Mouse hover is used to trigger the tooltip.
test('tooltips', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()

    await page.getByRole('button', { name: 'Top' }).hover()
    await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip')
})

// Dialog test
// It listens for a browser dialog popup and accepts it.
test('dialog box', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    page.on('dialog', dialog => {
        expect(dialog.message()).toEqual('Are you sure you want to delete?')
        dialog.accept()
    })

    await page.locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click()
    await expect(page.locator('tr', { hasText: 'mdo@gmail.com' })).not.toBeVisible()
})

// Web table test
// Demonstrates row selection, editing, and value validation.
test('web tables', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    const tableRowByEmail = page.getByRole('row', { name: 'twitter@outlook.com' })
    await tableRowByEmail.locator('.nb-edit').click()
    await tableRowByEmail.getByPlaceholder('Age').fill('35')
    await tableRowByEmail.locator('.nb-checkmark').click()
    await expect(tableRowByEmail.locator('td').last()).toHaveText('35')

    const tableRowById = page.getByRole('row').filter({ has: page.getByRole('cell').nth(1).getByText('10') })
    await tableRowById.locator('.nb-edit').click()
    await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.com')
    await page.locator('tbody').locator('.nb-checkmark').click()
    await expect(tableRowById.locator('td').nth(5)).toHaveText('test@test.com')

    const ages = ["20", "30", "40", "200"]

    for (let age of ages) {
        await page.getByPlaceholder('Age').fill(age)

        if (age == "200") {
            await expect(page.locator('tbody')).toContainText('No data found')
        } else {
            await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age)
            const allTableRows = await page.locator('tbody tr').all()
            for (let row of allTableRows) {
                await expect(row.locator('td').last()).toHaveText(age)
            }
        }
    }
})

// Datepicker test
// It selects a future date from the calendar.
test('datepicker', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const calendarInputField = page.getByPlaceholder('Form Picker')
    await calendarInputField.click()

    const date = new Date();
    date.setDate(date.getDate() + 100)
    const expectedDay = date.getDate().toString()
    const expectedMonth = date.toLocaleString('En-US', { month: 'short' })
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
    const expectedYear = date.getFullYear()
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

    let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`
    while (!currentMonthAndYear?.includes(expectedMonthAndYear)) {
        await page.locator('.next-month').click()
        currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    }

    await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
    await expect(calendarInputField).toHaveValue(expectedDate)
})

// Slider test
// It uses DOM attribute manipulation and mouse drag to move the slider.
test('sliders', async ({ page }) => {
    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await tempGauge.evaluate(element => {
        element.setAttribute('cx', '232.630')
        element.setAttribute('cy', '232.630')
    })
    await tempGauge.click()

    const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
    await tempBox.scrollIntoViewIfNeeded()

    const box: any = await tempBox.boundingBox()
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 100, y)
    await page.mouse.move(x + 100, y + 100)
    await page.mouse.up()
    await expect(tempBox).toContainText('30')
})

// iFrame test
// It targets an element inside an iframe.
test('iFrames', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()

    const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]')
    await frameLocator.getByRole('button', { name: 'Open Dialog with esc close' }).click()
})

// Drag and drop test
// It drags a task into the drop list.
test('Drag & drop', async ({ page }) => {
    await page.getByText('Extra Components').click()
    await page.getByText('Drag & Drop').click()

    await page.getByText('Clean my room').dragTo(page.locator('#drop-list'))

    await page.getByText('Get groceries').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()
})


/*

Common real-world uses
beforeAll: create test data through an API, or start a database connection
beforeEach: open the URL, log in, reset the state
afterEach: capture a screenshot on failure, clear cookies
afterAll: delete test data, close connections

*/