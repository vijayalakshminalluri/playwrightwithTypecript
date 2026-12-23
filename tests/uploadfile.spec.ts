import test, { expect } from "@playwright/test";
import path from "path";


test("test of single file upload", async({page})=>
{
    // store file path
    const filepath=path.join(__dirname,"../fileupload/image.png")
    await page.goto("https://qa-practice.netlify.app/file-upload")
    await page.waitForTimeout(3000)
    await page.locator('#file_upload').setInputFiles(filepath)
    await page.getByRole('button',{name:'Submit'}).click()
    const file_upload_response= await page.locator('#file_upload_response').allInnerTexts()
    console.log(file_upload_response)
    await expect(page.locator('#file_upload_response')).toHaveText(/You have successfully uploaded/)
    await page.waitForTimeout(4000)

})