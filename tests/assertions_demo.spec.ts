import test, { expect, Locator } from "@playwright/test";
import { TIMEOUT } from "node:dns";
import { title } from "node:process";
import { text } from "node:stream/consumers";
test("Assertins demo", async({page})=>
{
    await page.goto("https://qa-practice.netlify.app/register")
    await page.waitForTimeout(3000)
    const form_link=await page.getByRole('link',{name:'Forms'}).click()
    await page.waitForTimeout(3000)
    const login_click=await page.locator('//*[@id="login"]').click()
    //Assert text
    await expect(( page.getByRole("heading",{name:'Login - Shop'})) ).toBeVisible()
    const email:Locator=page.getByPlaceholder("Enter email - insert admin@admin.com")
    // assert element is to be visible
    await expect(email).toBeVisible()
    await email.fill("admin@admin.com")
    // assert the value in text box
    await expect(email).toHaveValue('admin@admin.com')
    //capture email id
    const emaittext=await email.inputValue()
    console.log(`user enter email is : ${emaittext}`)
    const passwordloc:Locator=page.getByRole("textbox",{name:'Password'})
    await expect(passwordloc).toBeVisible()
    await passwordloc.fill("admin123")
     // assert the value in text box
     await expect(passwordloc).toHaveValue("admin123");
    //capture password
    const pwdtct=await passwordloc.inputValue()
    console.log(`password is : ${pwdtct}`)
    await page.locator('//*[@id="submitLoginBtn"]').click()
    //capturing title text after login sucess
    const tiltelogin=page.getByRole("heading",{name:'SHOPPING CART'})
   await expect(tiltelogin).toBeVisible({ timeout: 300000 });
    await expect(tiltelogin).toContainText('SHOPPING CART')
    const titletext=await tiltelogin.allInnerTexts()
    console.log(titletext)
     const url=await expect(page).toHaveURL(/ecommerce/)
    console.log(url)
    const pagetitle=await expect(page).toHaveTitle(/QA Practice | Learn with RV/)
    console.log(title)
})
test("Register form",async({page})=>
{
    await page.goto("https://qa-practice.netlify.app/register")
    await page.waitForTimeout(2000)
    await expect(page.getByRole("heading",{name:"Register Form",exact:true})).toHaveText(/Form/)
    const fname:Locator= await page.getByPlaceholder("Enter first name")
    await fname.fill("Vijaya")
    await expect(fname).toHaveValue("Vijaya")
    const fnameenter=await fname.inputValue()
    console.log(fnameenter)
    const lname=await page.locator("#lastName")
    await lname.fill("Nalluri")
    await expect(lname).toHaveValue("Nalluri")
    const lnametext= await lname.inputValue()
    console.log(lnametext)
    const pnumber=page.getByRole('textbox',{name:'Enter phone number',exact:true})
    await pnumber.fill("6732939224")
    await expect(pnumber).toHaveValue("6732939224")
    const phnumber= await pnumber.inputValue()
    console.log(phnumber)
    const country=page.getByRole('combobox')
    await country.selectOption("India")
    const selectedcountry= await country.inputValue()
    console.log(selectedcountry)
    const email=page.getByRole('textbox',{name:'Enter email'})
    await email.fill("abcd@gmail.com")
    await expect(email).toHaveValue('abcd@gmail.com')
    const emailvalue=await email.inputValue()
    console.log(emailvalue)
    const pwd= page.locator('input.form-control').last()
    await pwd.fill("abcde890")
    await expect(pwd).toHaveValue('abcde890')
    const pwdtext= await pwd.inputValue()
    console.log(pwdtext)
    const checkbox=page.locator('input[type="checkbox"]')
    await checkbox.click()
    const register=page.getByRole('button',{name:'Register'}).click()
   // Locate success message
   const successmsg = page.locator('#message');

// Wait until message becomes visible
await successmsg.waitFor({ state: 'visible', timeout: 5000 });

// Capture message
const textmsg = await successmsg.innerText();

console.log("Success Message:", textmsg);

// // Validate message
// await expect(successmsg).toContainText("success");

})