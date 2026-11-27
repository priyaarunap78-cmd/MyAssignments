import{test} from "@playwright/test"

test("CSS selectors", async({page})=>
{
  await page.goto("https://login.salesforce.com/")

  await page.locator('input[id="identifier-11"]').fill('priyaarun.ap78@gmail.com')
  await page.locator('.slds-button--brand').click()
  await page.locator('#password-14').fill('Priyadharshini@3008')
  await page.locator('button[type="button"]').first().click()
  
})