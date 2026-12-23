import test, { expect, Locator } from "@playwright/test";

test("Handling check box", async({page})=>

{
    await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')
    await page.waitForTimeout(2000)
    // verify check box is checked or on checked
    const element:Locator=await page.locator('#remember')
    const ele_status= await element.isChecked()
    console.log(`check box status is :${ele_status}`)
    // Assert checkbox is already checked
    await expect(element).toBeChecked({checked:true})
    // Uncheck check box
    await element.uncheck()
     
    // Assert checkbox should not be checked.
    await expect(element).not.toBeChecked();
    await page.waitForTimeout(2000)
})

test("Handling check box1", async({page})=>
{
  await page.goto('https://qa-practice.netlify.app/checkboxes')
  await page.setDefaultTimeout(2000)
  // Verify Checkbox is checked or not
  const elemnt_status=await page.locator('#checkbox1').isChecked()
  console.log(elemnt_status)
 await page.setDefaultTimeout(2000)
  //verify checkbox  should not be checked
  await expect(page.locator('#checkbox1')).not.toBeChecked
  // select check box
  await page.locator('#checkbox1').check()
   await page.setDefaultTimeout(2000)
// verify checkbox should be selected
await expect(page.locator('#checkbox1')).toBeChecked()
const checkbox_count=await page.locator('div.form-check').count()
console.log(`no of check boxes: ${checkbox_count}`)
const check_box_name= await page.locator('div.form-check').allInnerTexts()
console.log(check_box_name)
 await page.setDefaultTimeout(2000)
})