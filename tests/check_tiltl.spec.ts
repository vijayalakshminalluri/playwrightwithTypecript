import test from "@playwright/test";

test('Verify Tile', async({page})=>
{
// launch url
await page.goto("https://www.istqb.in/")
// get title
const actual_Title: string =await page.title()

const expected_result="ITB - Official ISTQB Board |Software Testing Certifications"
if (actual_Title==expected_result)
{
    console.log("Title Matched")

}
else
{
    console.log("Title  not Matched") 
}
})

test('verify url security',async function({page})
{
    // open url
    await page.goto("https://mail.google.com/")
    const expect_url="https"
    const actual_url:string=await page.url()
    if(actual_url.startsWith(expect_url))
    {
        console.log("matched url")
    }
    else
    {
        console.log(" not matched url")
    }
    

})