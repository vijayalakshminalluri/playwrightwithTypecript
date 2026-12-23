import { test, expect } from "@playwright/test";

test('Auto wait methos',async({page})=>
{
     await page.goto("http://webapp.qedgetech.com")
     // write explicit time
    // await page.waitForURL('**/qedgetech.com/')
     // wait until user textbox  Visible
     await page.getByRole('textbox',{name:'User Name'}).waitFor({state:'visible'})
     await page.getByRole('textbox',{name:'User Name'}).fill('admin')
     await page.getByPlaceholder('Password').fill('master')
     await page.getByRole('button',{name:'Login',exact:true}).waitFor({state:'visible'})
     await page.getByRole('button',{name:'Login',exact:true}).click()
     await page.waitForURL(/dashboard/)
     await expect(page).toHaveTitle(/Dashboard /)
     await expect(page.locator('#ewPageCaption')).toBeVisible()
     await page.locator('#ewPageCaption').click()
})