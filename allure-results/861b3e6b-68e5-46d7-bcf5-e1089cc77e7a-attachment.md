# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Environment.spec.ts >>  Using Environmrnt
- Location: tests\Environment.spec.ts:4:1

# Error details

```
Error: locator.clear: Target page, context or browser has been closed
Call log:
  - waiting for locator('#username')
    - waiting for "http://webapp.qedgetech.com/login.php" navigation to finish...
    - navigated to "http://webapp.qedgetech.com/login.php"

```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | import { assert } from "node:console";
  3  | 
  4  | test(" Using Environmrnt", async({page})=>
  5  | {
  6  |     await page.goto(process.env.URL!)
  7  |     await page.waitForTimeout(2000) 
  8  |     const username=page.locator('#username')
> 9  |     await username.clear()
     |                    ^ Error: locator.clear: Target page, context or browser has been closed
  10 |     await page.waitForTimeout(2000)
  11 |     await username.fill(process.env.USERNAME!)
  12 |     await page.waitForTimeout(2000)
  13 |     const pwd= page.locator('#password')
  14 |     await pwd.clear()
  15 |     await page.waitForTimeout(2000)
  16 |     await pwd.fill(process.env.PASSWORD!)
  17 |     await page.locator('#btnsubmit').click()
  18 |     
  19 | 
  20 | })
```