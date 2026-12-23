import test from "@playwright/test";
import path from "path";

test("upload multiple files", async({page})=>
{
  const filespath = path.join(__dirname, '../fileupload/image.png')

const filespath2 = path.join(__dirname, '../fileupload/Receipt.pdf')

   await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
   await page.waitForTimeout(3000)
   await page.locator('#filesToUpload').setInputFiles([filespath,filespath2])
   await page.waitForTimeout(5000)
   const all_files= await page.locator('ul#fileList li').allInnerTexts()
   console.log(all_files)
   await page.locator('#filesToUpload').setInputFiles([]);
   await page.waitForTimeout(5000)
  const all_files2= await page.locator('ul#fileList li').allInnerTexts()
   console.log(all_files2)
})