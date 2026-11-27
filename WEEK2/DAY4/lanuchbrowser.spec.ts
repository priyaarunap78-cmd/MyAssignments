/* browser - actual browser(chorme , firefox and edge) 
contect - isolated inconginito session
page - tab inside the context */

import { chromium , test} from "@playwright/test"

test ('Lanuch browser',async()=>
{
     let browser = await chromium.launch({ headless : false})
     let context = await browser.newContext()
     let page = await context.newPage()

     await page.goto("https://www.flipkart.com/")
})

test.only ('lanuch browser', async({page})=>{
    await page.goto("https://www.flipkart.com/",{ waitUntil: 'domcontentloaded' })
    
})