# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Handlingdatepicker.spec.ts >> Handling date picker
- Location: tests\Handlingdatepicker.spec.ts:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('link', { name: 'Register ' }).nth(1)
    3 × waiting for "https://flights.qedgetech.com/" navigation to finish...
      - navigated to "https://flights.qedgetech.com/"

```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test('Handling calender1',async({page})=>{
  4  | //store dateof birth into one varibale
  5  | let dob:string ="5-Jun-2023"
  6  | const[date,month,year]=dob.split('-')
  7  | await page.goto('https://flights.qedgetech.com/')
  8  | await page.waitForTimeout(2000)
  9  | await page.getByRole('link',{name:'Register',exact:true}).last().click()
> 10 | //click on textbox to open calender
     |                                                            ^ Error: locator.click: Target page, context or browser has been closed
  11 | await page.locator('#popupDatepicker').click()
  12 | //select year from calender
  13 | await page.locator('.ui-datepicker-year').selectOption({label:year})
  14 | await page.waitForTimeout(2000)
  15 | //select month from calender
  16 | await page.locator('.ui-datepicker-month').selectOption({label:month})
  17 | await page.waitForTimeout(2000)
  18 | //select date from calender
  19 | await page.locator(`//a[text()=${date}]`).click()
  20 | await page.waitForTimeout(2000)
  21 | //capture selected date
  22 | const selecteddate = await page.locator('#popupDatepicker').inputValue()
  23 | console.log(selecteddate)
  24 | await page.waitForTimeout(2000)
  25 | })
  26 | test('Using webtable',async({page})=>{
  27 |     //store dateof birth into one varibale
  28 | let dob:string ="10-Feb-1978"
  29 | const[date,month,year]=dob.split('-')
  30 | await page.goto('https://flights.qedgetech.com/')
  31 | await page.waitForTimeout(2000)
  32 | await page.getByRole('link',{name:'Register',exact:true}).last().click()
  33 | //click on textbox to open calender
  34 | await page.locator('#popupDatepicker').click()
  35 | //select year from calender
  36 | await page.locator('.ui-datepicker-year').selectOption({label:year})
  37 | await page.waitForTimeout(2000)
  38 | //select month from calender
  39 | await page.locator('.ui-datepicker-month').selectOption({label:month})
  40 | await page.waitForTimeout(2000)
  41 | //store table into one varibale
  42 | const webtable = page.locator('.ui-datepicker-calendar')
  43 | //get all rows which are in tr tag
  44 | const rows =  webtable.locator('tr')
  45 | //count all rows 
  46 | const rowCount = await rows.all()
  47 | //iterate all rows
  48 | for (const eachrow of rowCount) {
  49 |     //get each row cells
  50 |     const cells = await eachrow.locator('td').all()
  51 |     //iterate all cells
  52 |     for (const eachcell of cells) {
  53 |         if( await eachcell.textContent()==date)
  54 |         {
  55 |             //click on date
  56 |             await eachcell.click()
  57 | 
  58 |         }
  59 |         
  60 |     }
  61 | }
  62 | //capture selected date
  63 | const selecteddate = await page.locator('#popupDatepicker').inputValue()
  64 | console.log(selecteddate)
  65 | await page.waitForTimeout(2000)
  66 | 
  67 | })
  68 | 
```