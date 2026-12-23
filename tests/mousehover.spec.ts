import test from "@playwright/test";

test("Handling Mouse hover",async({page})=>
{
   await page.goto("https://www.tatacliq.com")
   await page.waitForTimeout(3000)
   // mouse over to categories
   await page.locator('#accordion-header-1').hover()
   await page.waitForTimeout(3000)
   await page.getByRole('button',{name:"Men's Fashion button, Press right arrow or Enter to expand",exact:true}).hover()
    await page.waitForTimeout(3000)
   await page.locator('.DesktopHeader__subCategoryDetailsValues').first().click()
    await page.waitForTimeout(3000)
    console.log( await page.title())

})