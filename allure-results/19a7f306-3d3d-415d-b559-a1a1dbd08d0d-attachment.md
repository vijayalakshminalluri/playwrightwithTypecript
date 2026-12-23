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
  - waiting for getByRole('link', { name: 'Register', exact: true }).last()
    - waiting for "https://flights.qedgetech.com/" navigation to finish...
    - navigated to "https://flights.qedgetech.com/"

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]: Please wait while your request is being verified...
```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test("Handling date picker",async({page})=>
  4  | {
  5  |     let dob='16-Nov-2024'
  6  |     let dobArray = dob.split('-');
  7  |      console.log(dobArray);
  8  |     await page.goto('https://flights.qedgetech.com/')
  9  |     await page.waitForTimeout(2000)
> 10 |     await page.getByRole('link',{name:'Register',exact:true}).last().click()
     |                                                                      ^ Error: locator.click: Target page, context or browser has been closed
  11 | 
  12 |     
  13 | 
  14 | })
```