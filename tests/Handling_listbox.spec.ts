import test, { expect, Locator } from "@playwright/test";

test("Handling  sigle list box",async({page})=>
{
await page.goto("https://www.amazon.in/")
 await page.waitForTimeout(3000)
 const list_box:Locator= await page.getByRole('combobox')
 // verify list box is visble
  await list_box.isVisible()
 await page.waitForTimeout(2000)
 // select option list box using values
 await list_box.selectOption('Apps & Games')
 const selected_option1= await list_box.textContent()
console.log(selected_option1)
 await page.waitForTimeout(3000)
 // select option from list box using label;
await list_box.selectOption({label:"Furniture"})
const selected_option2= await list_box.textContent()
console.log(selected_option2)
 await page.waitForTimeout(3000)
// select options from listbox using value
await list_box.selectOption({value:'search-alias=computers'})
// verify value select in listbox
await expect(list_box).toHaveValue('search-alias=computers')
const selected_option3= await list_box.inputValue()
console.log(selected_option3)
await page.waitForTimeout(3000)
// select options from listbox using value
await list_box.selectOption({index:9})
// print selected variable
const selected_option4= await list_box.textContent()
console.log(selected_option4)
 await page.waitForTimeout(3000)
})
test("Handling list box",async({page})=>
{
    await page.goto('https://qa-practice.netlify.app/register')
    await page.waitForTimeout(3000)
    // select option using values
    await page.locator('#countries_dropdown_menu').selectOption('India')
    await page.waitForTimeout(3000)
    const  Option1 = await page.locator('#countries_dropdown_menu').inputValue()
     await console.log(Option1)
     // select option using value
      await page.locator('#countries_dropdown_menu').selectOption({value:'Australia'})
      const  Option2 = await page.locator('#countries_dropdown_menu').inputValue()
      await console.log(Option2)
      await page.waitForTimeout(3000)
      // select using lable
       await page.locator('#countries_dropdown_menu').selectOption({label:'Cambodia'})
        const  Option3 = await page.locator('#countries_dropdown_menu').inputValue()
        console.log(Option3)
        await page.waitForTimeout(3000)
        // select by using index
        await page.locator('#countries_dropdown_menu').selectOption({index:9})
        const Option4 = await page.locator('#countries_dropdown_menu').inputValue()
        console.log(Option4)
        await page.waitForTimeout(3000)
})
