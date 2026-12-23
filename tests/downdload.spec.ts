import test, { expect } from "@playwright/test";
import path from "node:path";

test("downloading File", async({page})=>
{
    // Navigate URl
    await page.goto('https://demoqa.com/upload-download')
    // wait for download event with out using Await
  const downloadresult =page.waitForEvent('download')
   // Identify & Click on download
   await page.locator('#downloadButton').click()
   const downloadedfile= await downloadresult
   console.log(downloadedfile)
   // by using path generate the path to store download file
   const dowonloaddir=await path.join(__dirname,'../downlod')
   // download  suggestedfilename()--will return file name
   const filename= await downloadedfile.suggestedFilename()
   console.log(filename)
   const filepath=path.join(dowonloaddir,filename)
   //copy download to  specified path
   await downloadedfile.saveAs(filepath)
  

   
})