import test from "@playwright/test";
test("Handling Keyboard actions",async({page})=>
{
      await page.goto("https://www.google.com/")
    await page.waitForTimeout(2000)
    await page.locator('#ti6dpd').pressSequentially('Playwright Openings')
    //await page.keyboard.insertText("Playwright Openings")
        await page.waitForTimeout(2000)
        //to select 5 th auto suggestion
        for(let i=0;i<=5;i++)
        {
           await page.keyboard.press('ArrowDown')
           await page.waitForTimeout(2000)
        }
        await page.keyboard.press('Enter')
        await page.waitForTimeout(2000)
})

test("Handling UpArrow",async({page})=>
{
   await page.goto('https://accounts.google.com/')
   await page.waitForTimeout(2000)
   const dropdown=await page.locator('//*[@id="yDmH0d"]/c-wiz/main/div[3]/div/div[2]/div/div/div[1]/div/button/span')
   await dropdown.click()
    await page.waitForTimeout(3000)
    for(let i=0;i<=3;i++)
        {
           await page.keyboard.press('ArrowDown')
           await page.waitForTimeout(3000)
        }
        await page.keyboard.press('Enter')
        await page.waitForTimeout(2000)

})

test("Handling Auto suggestions",async({page})=>
{
   await page.goto('https://www.google.com/')
   await page.waitForTimeout(3000)
   await page.locator('.gLFyf').pressSequentially('playwright openings')
   await page.waitForTimeout(3000)
   const Alloptions= await page.locator('ul[role="listbox"]>li')
   const optionsdata=await Alloptions.allInnerTexts()
   console.log(optionsdata)
   const count=await Alloptions.count()
   console.log(count)

   for (const element of optionsdata) {
         console.log(element)
   }
   
})
