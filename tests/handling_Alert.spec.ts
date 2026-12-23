import test, { expect } from "@playwright/test";
import { link } from "node:fs";

test("Handling Alert",async({page})=>
{
 page.goto('https://the-internet.herokuapp.com/')
await page.waitForTimeout(2000)
await page.getByRole("link",{name:'JavaScript Alerts'}).click()
await page.waitForTimeout(2000)
// Create dialog Listners
page.on('dialog',async(dialog)=>{
       const dailog_alert= dialog.type()
       console.log(`alert typw : ${dailog_alert}`)
// returing dailog message
      const message_text=dialog.message()
      console.log(`Dailog message: ${message_text}`)
      dialog.accept()

})
// click for alret ina page
await expect(page).toHaveURL("https://the-internet.herokuapp.com/javascript_alerts")
await page.getByText('Click for JS Alert').click()
await page.waitForTimeout(2000)
const webmessage= await page.locator('#result').textContent() 
 console.log(webmessage)
})
test(" Handling Confirm box",async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
     await page.waitForTimeout(2000)
    // handling Dailog listner
    page.on("dialog",async(dialog)=>
    {
      const confirm_alert=dialog.type()
      console.log(`alert type is :: ${confirm_alert}`)
      const confirm_box_text= dialog.message()
      console.log(`Message is : ${confirm_box_text}`)
      dialog.dismiss()
    })
    await page.getByText('Click for JS Confirm').click()
    await page.waitForTimeout(2000)
    const webmessage= await page.locator('#result').textContent() 
    console.log(webmessage)
}
)