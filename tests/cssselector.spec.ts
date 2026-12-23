import test from "@playwright/test";

test('using Css select',async({page})=>
{
 await page.goto("https://qa-practice.netlify.app/auth_ecommerce")
 await page.waitForTimeout(3000)
 await page.locator('input#email').fill('admin@admin.com')
 await page.locator('inputform-control').nth(1).fill("admin123")
 await page.locator('button.btn.btn-primary').first().click
})