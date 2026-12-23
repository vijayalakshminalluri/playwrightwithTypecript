import test from "@playwright/test";
import { assert } from "node:console";

test(" Using Environmrnt", async({page})=>
{
    await page.goto(process.env.URL!)
    await page.waitForTimeout(2000) 
    const username=page.locator('#username')
    await username.clear()
    await page.waitForTimeout(2000)
    await username.fill(process.env.USERNAME!)
    await page.waitForTimeout(2000)
    const pwd= page.locator('#password')
    await pwd.clear()
    await page.waitForTimeout(2000)
    await pwd.fill(process.env.PASSWORD!)
    await page.locator('#btnsubmit').click()
    

})