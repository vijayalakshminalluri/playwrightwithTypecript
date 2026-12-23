import test, { Locator } from "@playwright/test";
import { getRawPointer } from "node:ffi";

test("Using get methos", async({page})=>
{
    await page.goto("https://www.google.com")
    await page.waitForTimeout(5000)
    const elemet:Locator=page.getByRole('link',{name:'Gmail'})
    const gmail_text=await elemet.textContent()
    console.log(gmail_text)
    const gmial_url= await elemet.getAttribute('href')
    console.log(gmial_url)
})
test("print all labels",async({page})=>
{
    await page.goto("https://qa-practice.netlify.app/register")
    await page.waitForTimeout(5000)
    const label_str:Locator=page.locator("form#registerForm>div>label")
    const label_text=await label_str.allInnerTexts()
    console.log(label_text)

})