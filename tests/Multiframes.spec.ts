import test, { expect } from "@playwright/test";

test("Handling mutiframes", async({page})=>
{
    await page.goto('https://demo.automationtesting.in/Frames.html')
    await page.waitForTimeout(2000)
    const frame=page.frameLocator('#singleframe')
    await frame.locator('[type="text"]').first().fill('Testing')
     await expect(frame.locator('[type="text"]').first()).toHaveValue('Testing')
     await page.waitForTimeout(2000)
     await page.locator('.analystic').last().click()
     const outerframe= await page.frameLocator('#Multiple>iframe')
     const innerframe=outerframe.frameLocator('.iframe-container iframe')
     await  innerframe.locator('[type="text"]').last().fill('Selenium')
      await page.waitForTimeout(3000)
     await expect(innerframe.locator('[type="text"]').last()).toHaveValue('Selenium')
})

