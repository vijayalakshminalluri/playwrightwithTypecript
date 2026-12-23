import { test } from "@playwright/test";

test('checking Title and Url', async ({ page }) => {

    // Launch URL
    await page.goto('https://www.amazon.in/deals');

    // Get Title
    const page_Title = await page.title();

    console.log("Page Title:", page_Title);
    console.log("Title Length:", page_Title.length);

    // Get URL
    const strurl = page.url();

    console.log("Page URL:", strurl);
    console.log("URL Length:", strurl.length);

});