
import { test } from "@playwright/test";

// 1. Using Page fixture
test('using page fixture', async ({ page }) => {

    await page.goto('https://google.com');

});

// 2. Using Browser fixture
test("Browser Fixture", async ({ browser }) => {

    // Create first browser context
    const context = await browser.newContext();

    // Create first page inside context
    const page = await context.newPage();

    await page.goto("https://google.com");

    // Create second page in the SAME context
    const page1 = await context.newPage();

    await page1.goto("https://www.tpointtech.com/");

    // Create another independent browser context
    // Create a page inside second context
    const page2 = await context.newPage();

    await page2.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Close contexts
    await context.close();
   

});
