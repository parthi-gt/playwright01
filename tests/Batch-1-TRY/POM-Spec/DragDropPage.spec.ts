import { test } from '@playwright/test'
import { NavigationPage } from '../POM/Page/NavigationPage'
import { DragDropPage } from '../POM/Page/DragDropPage'

let dragDrop: DragDropPage

test.beforeEach(async ({ page }) => {
    const navigateTo = new NavigationPage(page)
    dragDrop = new DragDropPage(page)
    await navigateTo.openApp()
    await navigateTo.dragDropPage()
})

test.describe('Drag & Drop page', () => {

    test('Drag & drop', async () => {
        await dragDrop.dragTaskToDropList('Clean my room')
        await dragDrop.dragTaskToDropListWithMouse('Get groceries')
    })
})
