 import { chromium , webkit,test } from "@playwright/test";

test("Redbus in Edge",async()=>{

    let browser = await chromium.launch({channel :"msedge",headless: false}) 
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto(" https://www.redbus.in")
    let title = await page.title()
    let url = await page.url()

    console.log("Page title is",title)
    console.log("The page URL is",url)
}) 

test("Flipkart in webkit",async()=>{
    let browser = await webkit.launch({headless:false})
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.flipkart.com/")

    let title = await page.title()
    let url = page.url()

    console.log("The page title is ",title);
    console.log("URL: ",url);
    
    
})