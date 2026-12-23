import test from "@playwright/test";

test("Verify  craft optio exist or not" ,async({page})=>
{
        // verify craft option is exits in list box or not
    const verfied_option='Craft'
    const isexit=false
    await page.goto('https://www.ebay.com/')
    const lis_options=await page.getByRole('combobox')
    // count all options list box
    const alloptions= await lis_options.allTextContents()
    console.log(alloptions.length)
})