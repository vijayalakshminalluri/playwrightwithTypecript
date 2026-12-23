
import test, { expect } from "@playwright/test";

test.skip("Login test", async ({ page }) => {

    await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');

    await page.waitForTimeout(2000);

});

test.fail('Invalid Login', async ({ page }) => {
await page.goto('http://orangehrm.qedgetech.com/');
await page.locator('#txtUsername').fill('Admin');
await page.locator('#txtPassword').fill('WrongPassword');
await page.locator('#btnLogin').click();
await expect(page).toHaveURL(/dashboard/);
});

test.fixme('Verify Employee Delete', async ({ page }) => {
await page.goto('http://orangehrm.qedgetech.com/');
// Bug exists in application
// Test will not execute
});

test('Upload A  Photo', async ({ page }) => {
   // test.slow()
await page.goto('http://orangehrm.qedgetech.com/');
await page.locator('#txtUsername').fill('Admin');
await page.locator('#txtPassword').fill('Qedge123!@#');
await page.locator('#btnLogin').click();
await expect(page).toHaveURL(/dashboard/);

});

test('OrangeHRM Login', async ({ page }) => {
await test.step('Open Login Page', async () => {
await page.goto('http://orangehrm.qedgetech.com/');
})
await test.step('Enter Username', async () => {
await page.fill('#txtUsername','Admin');
})
await test.step('Enter Password', async () => {
await page.fill('#txtPassword','Qedge123!@#');
})
await test.step('Click Login Button', async () => {
await page.click('#btnLogin');
})
await test.step('Verify Dashboard', async () => {
await expect(page).toHaveURL(/dashboard/);
})
})



