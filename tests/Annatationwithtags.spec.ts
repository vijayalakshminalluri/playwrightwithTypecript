import test, { expect } from "@playwright/test"

test.describe("Orange HRM Login Module",()=>{
    test('Login With Valid data',async({page})=>{
        await page.goto('http://orangehrm.qedgetech.com/')
        await page.locator('#txtUsername').fill('Admin')
        await page.locator('#txtPassword').fill('Qedge123!@#')
        await page.locator('#btnLogin').click()
        await expect(page).toHaveURL(/dashboard/)
    })
    test('Login With InValid data',async({page})=>{
         await page.goto('http://orangehrm.qedgetech.com/')
        await page.locator('#txtUsername').fill('Admin')
        await page.locator('#txtPassword').fill('Qedge123')
        await page.locator('#btnLogin').click()
        const element = page.locator('#spanMessage')
         const error_message =await element.textContent()
         console.log(error_message)
         await expect(element).toContainText(/Invalid /)
    })
    test('Login With Balnk data',async({page})=>{
        await page.goto('http://orangehrm.qedgetech.com/')
        await page.locator('#txtUsername').fill('')
        await page.locator('#txtPassword').fill('')
        await page.locator('#btnLogin').click()
        const element = page.locator('#spanMessage')
         const error_message =await element.textContent()
         console.log(error_message)
         await expect(element).toContainText(/cannot be empty/)
    })
})