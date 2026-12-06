import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { TooltipPage } from '../POM/Page/TooltipPage'

let tooltip: TooltipPage

test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    tooltip = new TooltipPage(page)
    await navigateTo.openApp()
    await navigateTo.tooltipPage()
})

test.describe('Tooltip page', () => {

    test('tooltips', async () => {
        await tooltip.hoverButton('Top')
        await tooltip.verifyTooltipText('This is a tooltip')
    })
})
