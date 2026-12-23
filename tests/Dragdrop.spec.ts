import test, { expect } from "@playwright/test";

test("Handling Drag and drop",async({page})=>
{
    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html')
    await page.waitForTimeout(2000)
    const element =await page.locator('#draggable')
    const target= await page.locator('#droppable')
  // drag source element to target position
    await element.dragTo(target)
     await page.waitForTimeout(2000)
   const drop=await page.getByText('Dropped!')
   console.log( await drop.last().allTextContents())
    await page.waitForTimeout(2000)
   await expect(drop).toHaveText('Dropped!')
})

 test("scroll up/down",async({page})=>
  {
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(2000)
    await page.getByRole('link',{name:'Facebook'}).scrollIntoViewIfNeeded()
    await page.getByRole('link',{name:'Facebook'}).click()
   await page.waitForTimeout(3000)
   console.log( await page.title())
   await expect(page).toHaveURL('https://www.facebook.com/AmazonIN')
   await page.waitForTimeout(4000)
   await page.goBack()
   await page.locator('[data-csa-c-content-id="nav_cs_mobiles"]').scrollIntoViewIfNeeded()
   await page.locator('[data-csa-c-content-id="nav_cs_mobiles"]').click()
   await page.waitForTimeout(3000)
   console.log( await page.title())
  })