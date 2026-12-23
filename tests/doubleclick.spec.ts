import test, { expect } from "@playwright/test";

test("double click", async({page})=>
{
    await page.goto('https://qa-practice.netlify.app/double-click')
    await page.waitForTimeout(2000)
    const button=await page.locator('#double-click-btn')
    await button.dblclick()
    const result=await page.locator('#double-click-result').allTextContents()
    console.log(result)
    await expect( page.locator('#double-click-result')).toContainText('Congrats, you double clicked!')
     await page.waitForTimeout(2000)
})

test("Double clik", async({page})=>
{
    await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
    await page.waitForTimeout(2000)
    page.on('dialog',async(dialog)=>{
        // print dailog type
        console.log(`alert type::${dialog.type}`)
        //dailog text
        console.log(`Dailog message::${dialog.message}`)
        dialog.accept()
    })
    await page.waitForTimeout(2000)
    await page.getByRole('button',{name:'Double-Click Me To See Alert'}).dblclick()

    
})