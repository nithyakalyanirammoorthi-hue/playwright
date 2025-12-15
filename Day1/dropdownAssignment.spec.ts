import {test,expect, chromium} from '@playwright/test'

 test("Create Lead in Test Leaf CRM",async({page})=>{

    await page.goto("https://leafground.com/select.xhtml");
    await page.selectOption('[class="ui-selectonemenu"]',{label:'Selenium'});
    const dropdownlocator = await page.locator(`[class="ui-selectonemenu"]>option`)
    const dropdowncount = await dropdownlocator.count();
    for(let index=0;index<dropdowncount; index++){
        console.log(await dropdownlocator.nth(index).innerText());
    }
    await page.locator(`//*[text()='Select Country']`).last().click()
    await page.locator(`[data-label="India"]`).click()
    await page.waitForTimeout(3000)
    await page.locator(`[id="j_idt87:city_label"]`).click();
    await page.waitForTimeout(3000)
    const bangalore= await page.locator(`[data-label="Bengaluru"]`).isVisible();
    const chennai= await page.locator(`[data-label="Chennai"]`).isVisible();
    const delhi= await page.locator(`[data-label="Delhi"]`).isVisible();//*[text()='Select Country']
    if(bangalore==true && chennai==true && delhi==true){
        console.log("All cities related to India is displayed")
    }else{
        console.log("All cities related to India is not displayed")
    }

    await page.locator(`[data-label="Chennai"]`).click()
    await page.locator(`[class="ui-button-text"]`).click()
    await page.locator(`[data-item-label="Appium"]`).click()
    await page.locator(`[data-item-label="Selenium WebDriver"]`).click()
    await page.locator(`[data-item-value="Playwright"]`).click()
    await page.locator(`[id="j_idt87:lang_label"]`).click()
    await page.locator(`//li[text()='Tamil']`).click()
    const langDropDown = await page.locator(`//*[@id="j_idt87:lang_items"]/li`)
    const langDropDownCount = await langDropDown.count();
    for(let index=0;index<langDropDownCount; index++){
        console.log(await dropdownlocator.nth(index).innerText());
    }
    await page.locator(`[id="j_idt87:value_label"]`).click()
    await page.locator(`[data-label="இரண்டு"]`).click();
})