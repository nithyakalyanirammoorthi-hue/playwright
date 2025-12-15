import {chromium, test, webkit} from '@playwright/test'

test("Launch flipkart and redbus application",async()=>{
    const browser = await webkit.launch();
    const context = await browser.newContext();
    const page    = await context.newPage();
    await page.goto("https://www.redbus.in/");
    var title=await page.title();
    var url= await page.url();
    console.log("Browser is successfully launched: " +url + "and the title is " + title)
    const browser1 = await chromium.launch({channel: 'msedge'})
    const context1 = await browser.newContext();
    const page1    = await context.newPage();
    await page.goto("https://www.flipkart.com/");
    var title1=await page.title();
    var url1= await page.url();
    console.log("Browser is successfully launched: " +url1 + "and the title is " + title1)


})