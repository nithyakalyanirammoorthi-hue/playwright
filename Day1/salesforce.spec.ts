import { test } from "@playwright/test";



 test("Test to launch a browser",async ({page})=>{  // page fixture

await page.goto(`https://login.salesforce.com/`)
await page.locator(`[id="username"]`).fill(`dilipkumar.rajendran@testleaf.com`)
await page.locator(`#password`).fill(`TestLeaf@2025`)
await page.locator(`input`).nth(21).click()

await page.waitForTimeout(3000);


/* Priority to choose your attribute value:
1. aria-label
2. id
3, name
4. class */



 })


//Playwright Locator Methods


//nth()
//first()
//last()
//dilipkumar.rajendran@testleaf.com
//TestLeaf@2025