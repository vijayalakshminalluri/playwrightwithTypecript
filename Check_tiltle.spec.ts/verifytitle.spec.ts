import test from "@playwright/test";

test('checking Title and Url', async({page})=>
{
 // launch Url
   await page.goto('https://www.amazon.in/deals?ref_=nav_cs_coupons&bubble-id=deals-collection-coupons',)
   // hard time to suspend too( wait)
//    await page.waitForTimeout(50000) 
   // get Title
    const page_Title= await page.title()
     
     const actual_str="Amazon.in - Deals"
     if(page_Title==actual_str)
     {
     console.log(`Tiltle matched: ${page_Title}`)
     }
     console.log((await page_Title).length)
     // page Url and lenght of url
     const strurl=page.url()
     console.log(strurl)
       console.log(strurl.length)
})