
import test, { expect } from "@playwright/test";

test("Gmail country", async ({ page }) => {

    
   await page.goto("https://accounts.google.com/v3/signin/identifier?continue=https://mail.google.com/mail/?service%3Dmail%26flowName%3DGlifWebSignIn%26flowEntry%3DAccountChooser%26ec%3Dasw-gmail-globalnav-signin&uj=gafb-gmail_asw-globalnav-en&flowName=GlifWebSignIn&flowEntry=ServiceLogin&dsh=S588926459:1795510732691903")

    const list_country = page.locator('.VfPpkd-aPP78e');

    await list_country.click();

    // Locate all country options
    const countries = page.locator('[role="option"]');

    // Get count
    const list_count = await countries.count();

    console.log("Option count:", list_count);

    // Get country names
    const countryNames = await countries.allTextContents();
console.log(countryNames)

});
