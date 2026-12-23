import test from "@playwright/test";

test('Handling calender1',async({page})=>{
//store dateof birth into one varibale
let dob:string ="5-Jun-2023"
const[date,month,year]=dob.split('-')
await page.goto('https://flights.qedgetech.com/')
await page.waitForTimeout(2000)
await page.getByRole('link',{name:'Register',exact:true}).last().click()
//click on textbox to open calender
await page.locator('#popupDatepicker').click()
//select year from calender
await page.locator('.ui-datepicker-year').selectOption({label:year})
await page.waitForTimeout(2000)
//select month from calender
await page.locator('.ui-datepicker-month').selectOption({label:month})
await page.waitForTimeout(2000)
//select date from calender
await page.locator(`//a[text()=${date}]`).click()
await page.waitForTimeout(2000)
//capture selected date
const selecteddate = await page.locator('#popupDatepicker').inputValue()
console.log(selecteddate)
await page.waitForTimeout(2000)
})
test('Using webtable',async({page})=>{
    //store dateof birth into one varibale
let dob:string ="10-Feb-1978"
const[date,month,year]=dob.split('-')
await page.goto('https://flights.qedgetech.com/')
await page.waitForTimeout(2000)
await page.getByRole('link',{name:'Register',exact:true}).last().click()
//click on textbox to open calender
await page.locator('#popupDatepicker').click()
//select year from calender
await page.locator('.ui-datepicker-year').selectOption({label:year})
await page.waitForTimeout(2000)
//select month from calender
await page.locator('.ui-datepicker-month').selectOption({label:month})
await page.waitForTimeout(2000)
//store table into one varibale
const webtable = page.locator('.ui-datepicker-calendar')
//get all rows which are in tr tag
const rows =  webtable.locator('tr')
//count all rows 
const rowCount = await rows.all()
//iterate all rows
for (const eachrow of rowCount) {
    //get each row cells
    const cells = await eachrow.locator('td').all()
    //iterate all cells
    for (const eachcell of cells) {
        if( await eachcell.textContent()==date)
        {
            //click on date
            await eachcell.click()

        }
        
    }
}
//capture selected date
const selecteddate = await page.locator('#popupDatepicker').inputValue()
console.log(selecteddate)
await page.waitForTimeout(2000)

})
