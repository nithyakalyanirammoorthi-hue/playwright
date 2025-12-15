import {test,expect, chromium} from '@playwright/test'
import { connect } from 'http2';

test("Launch Browser",async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://platform.testleaf.com/#/");
})