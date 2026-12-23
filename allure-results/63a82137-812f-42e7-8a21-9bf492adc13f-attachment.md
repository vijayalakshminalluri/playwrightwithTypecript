# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: IFrame.spec.ts >> Handling I frame
- Location: tests\IFrame.spec.ts:3:1

# Error details

```
Error: locator.dragTo: Target page, context or browser has been closed
Call log:
  - waiting for locator('.demo-frame').locator('#draggable')

```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test("Handling I frame",async({page})=>
  4  | {
  5  |     await page.goto('https://jqueryui.com/droppable/')
  6  |     await page.waitForTimeout(2000)
  7  |   const frame=  page.locator('.demo-frame')
  8  |  const source=  frame.locator('#draggable')
  9  |  const destination=frame.locator('#droppable')
> 10 |  await source.dragTo(destination)
     |               ^ Error: locator.dragTo: Target page, context or browser has been closed
  11 |  await expect(destination).toHaveText('Dropped!');
  12 | })
  13 | 
  14 | 
  15 | 
  16 | 
  17 | 
  18 | 
```