import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { SmartTablePage } from '../POM/Page/SmartTablePage'

let table: SmartTablePage

test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    table = new SmartTablePage(page)
    await navigateTo.openApp()
    await navigateTo.smartTablePage()
})

test.describe('Smart Table page', () => {

    test('dialog box', async () => {
        await table.deleteRowAndAcceptDialog('mdo@gmail.com', 'Are you sure you want to delete?')
        await table.verifyRowNotVisible('mdo@gmail.com')
    })

    test('web tables', async () => {
        await table.editAgeByEmail('twitter@outlook.com', '35')
        await table.verifyAgeByEmail('twitter@outlook.com', '35')

        await table.editEmailById('10', 'test@test.com')
        await table.verifyEmailById('10', 'test@test.com')

        const ages = ["20", "30", "40", "200"]
        for (const age of ages) {
            await table.filterByAge(age)
            if (age == "200") {
                await table.verifyNoDataFound()
            } else {
                await table.verifyAllRowsHaveAge(age)
            }
        }
    })
})
