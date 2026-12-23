import test, { Locator } from "@playwright/test";

test("buitinlocators",async({page})=>
{
    await page.goto("https://qa-practice.netlify.app/register")
    await page.waitForTimeout(3000)
    const fname:Locator= page.getByRole('textbox',{name:'First Name'})
    await fname.fill("Anilkumar")

})