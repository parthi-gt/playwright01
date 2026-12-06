import {test, expect} from '@playwright/test';

test('this is the first test', async ({page}) => {
await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
// This page has no "Forms" link; check the page heading instead
await expect(page.getByRole('heading', { name: 'Practice Page' })).toBeVisible();
})



// import { test } from '@playwright/test'

// test.beforeEach(async.({page})=>{
// await page.goto('https://playground.bondaracademy.com/')
// await page.getByText('Forms').click()
// await page.getByText('Form Layouts').click()

// test('Locator Syntax Rules', async ({ page })=> {

//     //find by-Tag
// page.locator('input')

// //find.by.ID
// page.locator('#inputEmail1')

// //find-by class.value
// I page.locator('.shape-rectangle')

// //find.by any attribute
// page.locator('[placeholder="Email"]')

// //find by.full.class.value
// page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

// //find.by several .selectors
// page.locator('input [placeholder="Email"] [nbinput]')

// //find.by-Xpath. (NOT.RECOMMNEDED)
// page.locator('//*[@id="inputEmail1"]')

// //find-by partial.text match
// page.locator[': text("Using") '[

// //find by exact.text.match
// page.locator(':text-is("Using the Grid")')

// })

// I
