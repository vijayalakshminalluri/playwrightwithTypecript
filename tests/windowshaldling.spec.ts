import test from "@playwright/test";

test("Handling multiple windows", async ({ page }) => {

    await page.goto('https://mail.google.com/');

    // Wait for popup event without await
    const Child_page = page.waitForEvent('popup');

    // Click the link that opens a new window
    await page.locator('[target="_blank"]').nth(1).click();

    // Capture child window
    const helppage = await Child_page;

    await helppage.waitForLoadState('domcontentloaded');

    // Print child page title
    console.log(`Help page title: ${await helppage.title()}`);

    // Click Main menu in child window
    await helppage.locator('[aria-label="Main menu"]').click();
   await helppage.getByRole('link', {
    name: 'Community',
    exact: true
}).click();
    // Close child window
    await helppage.close();

});