import test, { expect } from "@playwright/test";

test("Handle list box with multiple items",async({page})=>
{
    await page.goto('file:///C:/Users/VijayalakshmiNalluri/Downloads/multiple_select_dropdown.html')
    await page.waitForTimeout(4000)
    const label= await page.locator('#countries')
  // select multiple options using values

     await label.selectOption(['Canada','Germany','Japan'])
      await page.waitForTimeout(3000)
       // select multiple options using label
       await label.selectOption([{label:'Canada'},{label:'United Kingdom'},{label:'Japan'}])
        await page.waitForTimeout(3000)
         // select multiple options using value
        // await label.selectOption([{value:'Canada'},{value:'Japan'},{value:'United Kingdom'}])
         await label.selectOption([{ value: 'Canada' },{ value: 'UK' },{ value: 'Japan' }]);  
         const selected= await label.allInnerTexts()
         console.log(selected)
         await page.waitForTimeout(3000)
        // select multiple options using index
        await label.selectOption([{index:3},{index:4},{index:6}])
           await page.waitForTimeout(3000)
        })

        test("Counting no of options",async({page})=>
      {
         await page.goto('https://qa-practice.netlify.app/register')
         await page.waitForTimeout(3000)
         const country_count= await page.locator('#countries_dropdown_menu option').all()
         await page.waitForTimeout(3000)
         console.log(country_count.length)
      })