# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Annotation.spec.ts >> Invalid Login
- Location: tests\Annotation.spec.ts:12:6

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /dashboard/
Received string:  "http://orangehrm.qedgetech.com/symfony/web/index.php/auth/validateCredentials"
Timeout: 10000ms

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    23 × locator resolved to <html lang="en" xml:lang="en" xmlns="http://www.w3.org/1999/xhtml">…</html>
       - unexpected value "http://orangehrm.qedgetech.com/symfony/web/index.php/auth/validateCredentials"

```

```yaml
- textbox
- img
- img
- text: LOGIN Panel
- textbox
- text: Username
- textbox
- text: Password
- button "LOGIN"
- text: Invalid credentials
- link "Forgot your password?":
  - /url: /symfony/web/index.php/auth/requestPasswordResetCode
- text: OrangeHRM 4.10.1 © 2005 - 2026
- link "OrangeHRM, Inc":
  - /url: http://www.orangehrm.com
- text: . All rights reserved.
- link "LinkedIn OrangeHRM group":
  - /url: http://www.linkedin.com/groups?home=&gid=891077
  - img "LinkedIn OrangeHRM group"
- link "OrangeHRM on Facebook":
  - /url: http://www.facebook.com/OrangeHRM
  - img "OrangeHRM on Facebook"
- link "OrangeHRM on twitter":
  - /url: http://twitter.com/orangehrm
  - img "OrangeHRM on twitter"
- link "OrangeHRM on youtube":
  - /url: http://www.youtube.com/orangehrm
  - img "OrangeHRM on youtube"
```

# Test source

```ts
  1  | 
  2  | import test, { expect } from "@playwright/test";
  3  | 
  4  | test.skip("Login test", async ({ page }) => {
  5  | 
  6  |     await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');
  7  | 
  8  |     await page.waitForTimeout(2000);
  9  | 
  10 | });
  11 | 
  12 | test.fail('Invalid Login', async ({ page }) => {
  13 | await page.goto('http://orangehrm.qedgetech.com/');
  14 | await page.locator('#txtUsername').fill('Admin');
  15 | await page.locator('#txtPassword').fill('WrongPassword');
  16 | await page.locator('#btnLogin').click();
> 17 | await expect(page).toHaveURL(/dashboard/);
     |                    ^ Error: expect(page).toHaveURL(expected) failed
  18 | });
  19 | 
  20 | test.fixme('Verify Employee Delete', async ({ page }) => {
  21 | await page.goto('http://orangehrm.qedgetech.com/');
  22 | // Bug exists in application
  23 | // Test will not execute
  24 | });
  25 | 
  26 | test('Upload A  Photo', async ({ page }) => {
  27 |    // test.slow()
  28 | await page.goto('http://orangehrm.qedgetech.com/');
  29 | await page.locator('#txtUsername').fill('Admin');
  30 | await page.locator('#txtPassword').fill('Qedge123!@#');
  31 | await page.locator('#btnLogin').click();
  32 | await expect(page).toHaveURL(/dashboard/);
  33 | 
  34 | });
  35 | 
  36 | test('OrangeHRM Login', async ({ page }) => {
  37 | await test.step('Open Login Page', async () => {
  38 | await page.goto('http://orangehrm.qedgetech.com/');
  39 | })
  40 | await test.step('Enter Username', async () => {
  41 | await page.fill('#txtUsername','Admin');
  42 | })
  43 | await test.step('Enter Password', async () => {
  44 | await page.fill('#txtPassword','Qedge123!@#');
  45 | })
  46 | await test.step('Click Login Button', async () => {
  47 | await page.click('#btnLogin');
  48 | })
  49 | await test.step('Verify Dashboard', async () => {
  50 | await expect(page).toHaveURL(/dashboard/);
  51 | })
  52 | })
  53 | 
  54 | 
  55 | 
  56 | test.describe("Orange HRM Login Module",()=>{
  57 |     test('Login With Valid data',async({page})=>{
  58 |         await page.goto('http://orangehrm.qedgetech.com/')
  59 |         await page.locator('#txtUsername').fill('Admin')
  60 |         await page.locator('#txtPassword').fill('Qedge123!@#')
  61 |         await page.locator('#btnLogin').click()
  62 |         await expect(page).toHaveURL(/dashboard/)
  63 |     })
  64 |     test('Login With InValid data',async({page})=>{
  65 |          await page.goto('http://orangehrm.qedgetech.com/')
  66 |         await page.locator('#txtUsername').fill('Admin')
  67 |         await page.locator('#txtPassword').fill('Qedge123')
  68 |         await page.locator('#btnLogin').click()
  69 |         const element = page.locator('#spanMessage')
  70 |          const error_message =await element.textContent()
  71 |          console.log(error_message)
  72 |          await expect(element).toContainText(/Invalid /)
  73 |     })
  74 |     test('Login With Balnk data',async({page})=>{
  75 |         await page.goto('http://orangehrm.qedgetech.com/')
  76 |         await page.locator('#txtUsername').fill('')
  77 |         await page.locator('#txtPassword').fill('')
  78 |         await page.locator('#btnLogin').click()
  79 |         const element = page.locator('#spanMessage')
  80 |          const error_message =await element.textContent()
  81 |          console.log(error_message)
  82 |          await expect(element).toContainText(/cannot be empty/)
  83 |     })
  84 | })
```