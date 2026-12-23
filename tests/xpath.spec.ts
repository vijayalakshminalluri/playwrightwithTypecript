import test from "@playwright/test";

test("Using Xpath",async({page})=>
{
 await page.goto("https://qa-practice.netlify.app/register")

 await page.waitForTimeout(2000)
 await page.locator("(//form[@id='registerForm']//following::input)[1]").fill("Avanthika")
 await page.locator("(//form[@id='registerForm']//following::input)[2]").fill("Illuri")
 await page.locator("(//form[@id='registerForm']//following::input)[3]").fill("78342347")
await page.locator("(//form[@id='registerForm']//following::input)[4]").fill("abcdef@gmai.com")
await page.locator("(//form[@id='registerForm']//following::input)[5]").fill("password@538492")
await page.locator("(//form[@id='registerForm']//following::input)[6]").click()
await page.locator("//form[@id='registerForm']//following::button").click()
await page.waitForTimeout(4000)
 
})