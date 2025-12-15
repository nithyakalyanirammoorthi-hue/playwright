import { test } from '@playwright/test'; 

test('Save Salesforce Login', async ({ page }) => { 
await page.goto('https://login.salesforce.com/?locale=in'); 
await page.getByLabel('Username').fill('dilipkumar.rajendran@testleaf.com'); 
await page.getByLabel('Password').fill('TestLeaf@2025'); 
await page.getByRole('button', { name: 'Log In' }).click(); 
// Save session after login 
await page.context().storageState({path : 'Data/login_SF.json'})
})