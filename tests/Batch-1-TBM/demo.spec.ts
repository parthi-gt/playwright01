import {test,expect,Locator} from "@playwright/test" 

test("Verify CSS Locators", async ({page})=>{


await page.goto("https://demowebshop.tricentis.com/login");

//tagname#id

// //const searchbox: Locator = page.locator("input#small-searchterms");
// const searchbox: Locator = page.locator("#small-searchterms");
// await searchbox.fill("T-shirt");
// await page.waitForTimeout(5000)


//tagname with class


// //const searchbox: Locator = page.locator("input.search-box-text");
// const searchbox: Locator = page.locator(".search-box-text");
// await searchbox.fill("T-shirt");
// await page.waitForTimeout(5000)

//tag[attribute = value]

// const searchbox: Locator = page.locator("[name='q']");
// await searchbox.fill("T-shirt");
// await page.waitForTimeout(5000)


//tag.class[attribute = value]

const searchbox: Locator = page.locator("input.search-box-text[value='Search store']");
await searchbox.fill("T-shirt");
await page.waitForTimeout(5000)

})
