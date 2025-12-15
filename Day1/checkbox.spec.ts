import { test, expect, chromium } from '@playwright/test'
test("Checkbox assignment", async ({ page }) => {

    await page.goto("https://leafground.com/checkbox.xhtml");
    await page.locator(`//span[text()='Basic']`).click();
    await page.locator(`//span[text()='Ajax']`).click();
    await page.waitForTimeout(3000);
    let checkedPopUp = await page.locator(`//*[text()='Checked']`).isVisible()
    if (checkedPopUp == true) {
        console.log("Checked message is displayed");
    } else {
        console.log("Checked message is not displayed");
    }
    await page.locator(`//*[text()='Java']`).click()
    await page.locator(`//*[text()='Python']`).click()
    await page.locator(`[id="j_idt87:ajaxTriState"]`).click()
    await page.waitForTimeout(3000);
    const state1 = await page.locator(`//*[text()='State = 1']`).isVisible();
    if (state1 == true) {
        console.log("State 1 is displayed");
    } else {
        console.log("State 1 is not displayed");
    }
    await page.locator(`[id="j_idt87:ajaxTriState"]`).click()
    await page.waitForTimeout(3000);
    const state2 = await page.locator(`//*[text()='State = 2']`).isVisible();
    if (state2 == true) {
        console.log("State 2 is displayed");
    } else {
        console.log("State 2 is not displayed");
    }
    await page.locator(`[id="j_idt87:ajaxTriState"]`).click()
    await page.waitForTimeout(3000);
    const state0 = await page.locator(`//*[text()='State = 0']`).isVisible();
    if (state0 == true) {
        console.log("State 0 is displayed");
    } else {
        console.log("State 0 is not displayed");
    }
    const toggleswitch = await page.locator(`[class='ui-toggleswitch-slider']`).click();
    await page.waitForTimeout(3000);
    let checkedPopUp1 = await page.locator(`//*[text()='Checked']`).isVisible()
    if (checkedPopUp1 == true) {
        console.log("Checked message is displayed");
    } else {
        console.log("Checked message is not displayed");
    }
    await page.waitForTimeout(3000);
    const disableCheckBox = await page.locator(`[aria-label="Disabled"]`);
    const disabled = await disableCheckBox.isDisabled();

    // await page.waitForTimeout(3000);
    console.log("Disabled checkbox " +disabled)
    if (disabled == true) {
        console.log("Checked Box is disabled");
     } else {
         console.log("CheckBox is not disabled");
     }
    const multiCheckBox = await page.locator(`[data-label='Cities']`).click();
    await page.locator(`.ui-selectcheckboxmenu-item .ui-chkbox-box`).first().click();
    //await page.locator(`[data-item-value="London"]`).click();
    await page.waitForTimeout(3000)
    await page.locator(`.ui-selectcheckboxmenu-item .ui-chkbox-box`).nth(2).click();
    //await page.locator(`[data-item-value="Rome"]`).click();
    await page.waitForTimeout(3000);
    await page.close();
})