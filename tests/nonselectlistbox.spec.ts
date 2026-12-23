import test from "@playwright/test";
import { asyncWrapProviders } from "node:async_hooks";

test("Handling non select list box", async({page})=>
{
    await page.goto('https://demoqa.com/select-menu')
    await page.waitForTimeout(3000)
    // click listbox to open
    await page.locator('div.css-19bb58m').first().click()
    await page.waitForTimeout(2000)
    // click options
    await page.locator('#react-select-2-option-2').click()
     await page.waitForTimeout(2000)
      await page.locator('div.css-19bb58m').first().click()
      await page.waitForTimeout(2000)
     await page.locator('#react-select-2-option-1-0').click()
})

test("Handling multi list values with no select", async({page})=>
{
   await page.goto('https://demoqa.com/select-menu')
    await page.waitForTimeout(3000)
    // click listbox to open
   await page.locator('div.css-19bb58m').last().click()
   // get collection
   const all_options= await page.locator('div.css-qr46ko div')
   const count = await all_options.allInnerTexts()
   console.log(`print all options ${count.length}`)
    console.log(count)
    for(let i=0;i<count.length;i++)
    {
        await page.waitForTimeout(3000)
       await page.locator('#react-select-4-option-' + i).click();
       console.log(page.locator('#react-select-4-option-' + i).allTextContents)
       
    }
})