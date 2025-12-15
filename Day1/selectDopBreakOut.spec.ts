import {test,expect, chromium} from '@playwright/test'
import { stat } from 'fs';
import { connect } from 'http2';

test("Create Lead in Test Leaf CRM",async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.locator(`[id="username"]`).fill(`Demosalesmanager`)
    await page.locator(`#password`).fill(`crmsfa`)
    await page.locator(`[value="Login"]`).click()
    await page.locator(`//*[contains(text(),'CRM')]`).click()
    await page.locator(`//*[@href='/crmsfa/control/leadsMain']`).click();
    await page.locator(`[href='/crmsfa/control/createLeadForm']`).click()
    const actualcompanyName = await page.locator(`#createLeadForm_companyName`).fill(`CTS`)
    const actualFirstName = await page.locator(`#createLeadForm_firstName`).fill(`Nithya`)
    const actualLastName = await page.locator(`#createLeadForm_lastName`).fill(`Rammoorthi`)
    const dropdownlocator = await page.locator(`#createLeadForm_marketingCampaignId>option`)
    const dropdowncount = await dropdownlocator.count();
    for(let index=0;index<dropdowncount; index++){
        console.log(await dropdownlocator.nth(index).innerText());
    }

})