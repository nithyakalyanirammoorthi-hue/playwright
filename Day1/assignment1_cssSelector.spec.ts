import {test,expect, chromium} from '@playwright/test'

// test("Create Lead in Test Leaf CRM",async({page})=>{

//     await page.goto("http://leaftaps.com/opentaps/control/main");
//     await page.locator(`[id="username"]`).fill(`Demosalesmanager`)
//     await page.locator(`#password`).fill(`crmsfa`)
//     await page.locator(`[value="Login"]`).click()
//     await page.locator(`//*[contains(text(),'CRM')]`).click()
//     await page.locator(`//*[@href='/crmsfa/control/leadsMain']`).click();
//     await page.locator(`[href='/crmsfa/control/createLeadForm']`).click()
//     const actualcompanyName = await page.locator(`#createLeadForm_companyName`).fill(`CTS`)
//     const actualFirstName = await page.locator(`#createLeadForm_firstName`).fill(`Nithya`)
//     const actualLastName = await page.locator(`#createLeadForm_lastName`).fill(`Rammoorthi`)
//     await page.locator(`#createLeadForm_personalTitle`).fill(`Mrs`)
//     await page.locator(`#createLeadForm_generalProfTitle`).fill(`Hello Title`)
//     await page.locator(`#createLeadForm_annualRevenue`).fill('30503');
//     await page.locator(`#createLeadForm_departmentName`).fill(`IT`)
//     await page.locator(`#createLeadForm_primaryPhoneNumber`).fill(`9962608113`)
//     await page.locator(`[name="submitButton"]`).click()
//     console.log("Create lead form submitted successfully")
//     const companyName = await page.locator(`#viewLead_companyName_sp`)
//     await expect(companyName).toContainText(`CTS`)
//     console.log("Company Name is validated successfully")
//     const firstName = await page.locator(`#viewLead_firstName_sp`)
//     await expect(firstName).toContainText(`Nithya`)
//     console.log("First Name is validated successfully")
//     const lastName = await page.locator(`#viewLead_lastName_sp`)
//     await expect(lastName).toContainText(`Rammoorthi`)
//     console.log("Last Name is validated successfully")
//     const status = await page.locator(`#viewLead_statusId_sp`)
//     await expect(status).toContainText(`Assigned`)
//     var title1=await page.title();
//     console.log("The title is " + title1)

// })

// test("Edit lead in Test Leaf CRM",async({page})=>{
//      await page.goto("http://leaftaps.com/opentaps/control/main");
//     await page.locator(`[id="username"]`).fill(`Demosalesmanager`)
//     await page.locator(`#password`).fill(`crmsfa`)
//     await page.locator(`[value="Login"]`).click()
//     await page.locator(`//*[contains(text(),'CRM')]`).click()
//     await page.locator(`//*[@href='/crmsfa/control/leadsMain']`).click();
//     await page.locator(`[href='/crmsfa/control/findLeads']`).click()
//     await page.locator(`[name='firstName']`).last().fill(`Nithya`)
//     await page.locator(`//button[contains(text(),'Find Leads')]`).click()
//     await page.locator(`(//a[contains(text(),'11893')])[1]`).click();
//     await page.locator(`//a[contains(text(),'Edit')]`).click()
//     const newCompanyName = await page.locator(`#updateLeadForm_companyName`).fill(`CTS123`)
//     const newAnnualRevenue =await page.locator(`#updateLeadForm_annualRevenue`).fill(`102039`)
//     const newDepartment =await page.locator(`#updateLeadForm_departmentName`).fill(`computerscience`)
//     await page.locator(`#updateLeadForm_description`).fill(`Test desription`)
//     await page.locator(`[value='Update']`).click()
//     var complanyName1 = (await page.locator(`#viewLead_companyName_sp`).innerText())
//     complanyName1 = complanyName1.replace(' (11893)','')
//     console.log("Company Name is : " +complanyName1);
//     await expect(complanyName1).toEqual(newCompanyName)
//     console.log("Company Name is validated successfully")
//     const annualRevenue = await page.locator(`#viewLead_annualRevenue_sp`).innerText()
//     //await expect(annualRevenue).toEqual(newAnnualRevenue)
//     console.log("Annual Revenue is validated successfully")
//     const departmentupdated = await page.locator(`#viewLead_departmentName_sp`).innerText()
//     //await expect(departmentupdated).toEqual(newDepartment)
//     console.log("Department is validated successfully")
//     const title1=await page.title();
//     console.log(`The page title is: `+title1)

// })

test("Create a new account",async({page})=>{
    await page.goto("https://login.salesforce.com/");
    await page.getByLabel(`Username`).fill(`dilipkumar.rajendran@testleaf.com`)
    await page.getByLabel(`Password`).fill(`TestLeaf@2025`)
    await page.locator(`[name='Login']`).click()
    await page.waitForTimeout(6000)
    const title = await page.title();
    await expect(title).toContain("Home | Salesforce");
    const url = await page.url();
    await expect(url).toContain("https://testleaf.lightning.force.com/lightning/page/home")
    await page.locator(`[class='slds-icon-waffle']`).click()
    await page.waitForTimeout(6000)
    await page.getByText('View All').nth(3).click()
    await page.getByPlaceholder('Search apps or items...').fill(`Service`)
    await page.locator('[data-name="Service"]').first().click()
    await page.locator(`[title='Accounts']`).first().click()
    await page.waitForTimeout(6000)
    await page.getByRole('button', { name: 'New' }).click();
    await page.waitForTimeout(8000)
    await page.locator(`[class='slds-input']`).nth(2).fill('NithyaAccount')
    await page.locator(`[name='SaveEdit']`).click();
    // freezeDOM syntax - setTimeout(()=>{debugger;},10000)
    const toasterMessage = await page.locator(`//*[@data-aura-class="forceToastMessage"]`).isVisible()
    if(toasterMessage == true)
    {
    console.log("Toast message is loaded")
    }else{
            console.log("Toast message is not loaded")
    }
   //toast validation need update from mentor
})