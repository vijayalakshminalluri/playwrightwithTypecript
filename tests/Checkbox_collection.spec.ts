import test, { expect } from "@playwright/test";
import { count } from "node:console";

test("Counting and Selecting check boxes ", async({page})=>
{
     await page.goto('file:///C:/Users/VijayalakshmiNalluri/Downloads/checkbox_1_lyst1795448056400.html')
     await page.waitForTimeout(3000)
     // count all checkboxes 
     const element= await page.locator('[ type="checkbox"]')
     const count_check= await element.count()
     console.log(`No of check boxes are:${count_check}`)
     for( let i=0;i<count_check;i++)
     {
           // verify sattus of each checkbox
           const eachcheckbox_status=await element.nth(i).isChecked()
            await page.waitForTimeout(2000)
           // Get each text box name
           const checkbox_name= await element.nth(i).getAttribute('value')
           console.log(`${eachcheckbox_status} :: ${checkbox_name}`)
            await page.waitForTimeout(2000)
            
        if(eachcheckbox_status)
        {
            await element.nth(i).uncheck()
             await page.waitForTimeout(2000)
        }
        else
        {
            await element.nth(i).check()
             await page.waitForTimeout(2000)
        }
     }

})