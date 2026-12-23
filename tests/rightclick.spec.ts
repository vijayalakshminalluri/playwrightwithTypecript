import test from "@playwright/test";

test("right click",async({page})=>
{
    await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
    await page.waitForTimeout(2000)
       page.on('dialog',async(dialog)=>{
        console.log(`type of dailog:${dialog.type}`)
        console.log(`Dailog Text::${dialog.message}`)
        dialog.accept()
    })
    await page.getByText('right click me').click({button:'right'})
    await page.waitForTimeout(2000)
    await page.getByText('Edit').last().click()


})