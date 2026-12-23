import test, { expect } from "@playwright/test";

test("Handling hidden elements",async({page})=>
{
 await page.goto('https://qa-practice.netlify.app/show-hide-element')
 await page.waitForTimeout(3000)
 const hiddentext= await page.locator('#hiddenText').allInnerTexts()
 console.log(hiddentext)
 // Assert hidden should be visible
 await expect(page.locator('#hiddenText')).toBeVisible()
 // click hide button
 await page.locator('#showHideBtn').click()
  await page.waitForTimeout(3000)
  await expect(page.locator('#hiddenText')).toBeHidden()
})