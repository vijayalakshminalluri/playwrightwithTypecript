import test from "@playwright/test";
import path from "path";

test("Downloading File",async({page})=>
{
     // Navigate URl
await page.goto('https://www.selenium.dev/downloads/')
// Wait for download event
 const downloaded_event=page.waitForEvent('download')
 // locate and click download
  await page.locator('//html/body/div[2]/main/div[3]/div[2]/div/div/p[1]/a').click();
  // store 
 const downloadfile=await downloaded_event
 console.log(downloadfile)
 // Created path to store downloaded file
 const download_path=path.join(__dirname,'../downlods')
//It retrieves the suggested name of the downloaded file.
 const filename= await downloadfile.suggestedFilename()
   console.log(filename)
   // Generate complete file path
    const filepath = path.join(download_path, filename);
    // Save downloaded file
    await downloadfile.saveAs(filepath);
   

})