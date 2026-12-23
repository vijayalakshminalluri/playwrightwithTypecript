import test, { expect } from "@playwright/test";

test.beforeEach(async({ page }) => {
    await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');

    await page.waitForTimeout(2000);

    await page.locator('#txtUsername').fill('Admin');

    await page.locator('#txtPassword').fill('Qedge123!@#');

    await page.locator('#btnLogin').click();
     await page.waitForTimeout(2000);
    console.log(" ****** Before Each*******")
   
});
test("Admin", async ({ page }) => {

    await page.locator('#menu_admin_viewAdminModule').click();
    await expect(page.getByText("System Users")).toBeVisible();
     await page.waitForTimeout(2000);
    console.log("Test1 Admin tab Executed")

});
test("PIM", async ({ page }) => {

    await page.locator('#menu_pim_viewPimModule').click();
    await expect(page.getByText("Employee Information")).toBeVisible();
     await page.waitForTimeout(2000);
    console.log("Test2 PIM tab Executed")

});

test("Leave List", async ({ page }) => {

    await page.locator('#menu_leave_viewLeaveModule').click();
    await expect(page.getByText("Leave List").last()).toBeVisible();
     await page.waitForTimeout(2000);
    console.log("Test3 Leave List tab Executed")


});

test.afterEach(async ({ page }) => {

    await page.waitForTimeout(2000);

    console.log("After Each executed");

});
