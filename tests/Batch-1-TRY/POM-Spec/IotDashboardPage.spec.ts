import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { IotDashboardPage } from '../POM/Page/IotDashboardPage'

let dashboard: IotDashboardPage

// The IoT Dashboard is the app's home page, so no menu navigation is needed
test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    dashboard = new IotDashboardPage(page)
    await navigateTo.openApp()
})

test.describe('IoT Dashboard page', () => {

    test('sliders', async () => {
        await dashboard.setTemperatureGaugeByAttribute('232.630', '232.630')
        await dashboard.dragTemperatureGauge(100, 100)
        await dashboard.verifyTemperatureContains('30')
    })
})
