import test, { Locator } from "@playwright/test";

test("Handle webelements using css selector",async({page})=>
{
    // launch Url
    await page.goto('https://qa-practice.netlify.app/register')
    await page.waitForTimeout(3000)
    const fname:Locator= page.locator("#firstName")
    await fname.fill("Moksha")
    const lname:Locator=page.locator("input.form-control").nth(1)
    await lname.fill("Illuri")
    const pnumber:Locator=page.locator("input[placeholder^=Enter]").nth(2)
    await pnumber.fill("7887987669")
    const country:Locator=page.locator("select[id$='menu']")
    await country.selectOption("India")
    const email:Locator=page.locator("form>div>input#emailAddress")
    await email.fill("abcd123@gmail.vom")
    const pwd:Locator=page.locator("input[id*=word]").last()
    await pwd.fill("password@1234")
    const check:Locator=page.locator("input[type=checkbox]")
    await check.click()
    const button:Locator=page.locator("button#registerBtn")
    await button.click()
    await page.waitForTimeout(5000)
})