import {test,expect, chromium} from '@playwright/test'
import { stat } from 'fs';
import { connect } from 'http2';

test("Create Lead in Test Leaf CRM",async({page})=>{

    await page.goto("https://leafground.com/waits.xhtml");
    await page.locator(`[id='j_idt87:j_idt89']`).click();
    const visibility = await page.locator(`[id="j_idt87:j_idt90"]`).isVisible();
    console.log("Visibility check is" +visibility)
    await page.locator(`[id="j_idt87:j_idt92"]`).click();
    const invisibility = await page.locator(`[id="j_idt87:j_idt93"]`).isHidden();
    console.log("InVisibility check is" +invisibility)
    await page.locator(`[id="j_idt87:j_idt95"]`).click();
    const clickability = await page.locator(`[id="j_idt87:j_idt95"]`).isEnabled();
    console.log("clickability check is" +clickability)
    const textChange = await page.locator(`[id="j_idt87:j_idt99"]`).innerText();
    console.log("textChange check is" +textChange)
    await page.locator(`[id="j_idt87:j_idt98"]`).click();
    const textChangeNew = await page.locator(`[id="j_idt87:j_idt99"]`).innerText();
    console.log("textChangeNew check is" +textChangeNew)
    const textChangeflag = await expect(textChangeNew).toContain(textChange)

})