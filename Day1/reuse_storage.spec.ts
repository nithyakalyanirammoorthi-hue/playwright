import {test} from '@playwright/test'

test.use({storageState : 'Data/login_SF.json'})

test("Reuse the storage ", async({page})=>{
// Paste your Salesforce home page URL below 
await page.goto('https://testleaf.lightning.force.com/lightning/page/home'); 
await page.getByTitle('App Launcher', { exact: true }).click()
await page.getByText('View All', { exact: true }).click(); 
})