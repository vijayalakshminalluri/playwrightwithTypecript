# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks_orangehrm.spec.ts >> Admin
- Location: tests\hooks_orangehrm.spec.ts:17:1

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test.beforeEach(async({ page }) => {
  4  |     await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');
  5  | 
  6  |     await page.waitForTimeout(2000);
  7  | 
  8  |     await page.locator('#txtUsername').fill('Admin');
  9  | 
  10 |     await page.locator('#txtPassword').fill('Qedge123!@#');
  11 | 
  12 |     await page.locator('#btnLogin').click();
  13 |      await page.waitForTimeout(2000);
  14 |     console.log(" ****** Before Each*******")
  15 |    
  16 | });
  17 | test("Admin", async ({ page }) => {
  18 | 
  19 |     await page.locator('#menu_admin_viewAdminModule').click();
  20 |     await expect(page.getByText("System Users")).toBeVisible();
  21 |      await page.waitForTimeout(2000);
  22 |     console.log("Test1 Admin tab Executed")
  23 | 
  24 | });
  25 | test("PIM", async ({ page }) => {
  26 | 
  27 |     await page.locator('#menu_pim_viewPimModule').click();
  28 |     await expect(page.getByText("Employee Information")).toBeVisible();
  29 |      await page.waitForTimeout(2000);
  30 |     console.log("Test1 PIM tab Executed")
  31 | 
  32 | });
  33 | 
  34 | test("Leave List", async ({ page }) => {
  35 | 
  36 |     await page.locator('#menu_leave_viewLeaveModule').click();
  37 |     await expect(page.getByText("Leave List").last()).toBeVisible();
  38 |      await page.waitForTimeout(2000);
  39 |     console.log("Test1 Leave List tab Executed")
  40 | 
  41 | 
  42 | });
  43 | 
  44 | test.afterEach(async({page})=>
  45 | {
  46 |     page.close()
  47 |     console.log("After Each executed")
> 48 |      await page.waitForTimeout(2000);
     |                 ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  49 | })
  50 | 
```