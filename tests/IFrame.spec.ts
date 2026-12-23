import test, { expect } from "@playwright/test";

test("Handling I frame",async({page})=>
{
    await page.goto('https://jqueryui.com/droppable/')
    await page.waitForTimeout(2000)
  const frame=  page.frameLocator('.demo-frame')
 const source=  frame.locator('#draggable')
 const destination=frame.locator('#droppable')
 await source.dragTo(destination)
 await expect(destination).toHaveText('Dropped!');
//come back to main page
await page.getByRole('link',{name:'Button'}).click()
await page.waitForTimeout(2000)
await expect(page.locator('.entry-title')).toBeVisible()
})





