import test from "@playwright/test";

test.describe.configure({timeout:200000})
test("counting links",async({page})=>
{
     await page.goto("https://www.google.com")
    await page.waitForTimeout(3000)
    // get all links stiored in links in tag<a>
    const links=page.locator('a')
    // total  number of links

    const linkcount = await links.count()
    console.log(`no of links ${linkcount}`)
for(let i=1;i<=linkcount;i++)
{
  const lin_test=await links.nth(i).allTextContents()
  console.log(lin_test)
  
  const lin_url=await links.nth(i).getAttribute('href')
  console.log(lin_url)
}

})