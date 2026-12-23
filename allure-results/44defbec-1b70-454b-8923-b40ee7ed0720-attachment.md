# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: IFrame.spec.ts >> Handling I frame
- Location: tests\IFrame.spec.ts:3:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('iframe').contentFrame().locator('#droppable')
Timeout: 10000ms
- Expected substring  - 1
+ Received string     + 3

- Dropped!
+
+ 	Drop here
+

Call log:
  - Expect "toContainText" locator('iframe').contentFrame().locator('#droppable') with timeout 10000ms
  - waiting for locator('iframe').contentFrame().locator('#droppable')
    23 × locator resolved to <div id="droppable" class="ui-widget-header ui-droppable">…</div>
       - unexpected value "
	Drop here
"

```

```yaml
- paragraph: Drop here
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test("Handling I frame",async({page})=>
  4  | {
  5  |     await page.goto('https://jqueryui.com/droppable/')
  6  |     await page.waitForTimeout(2000)
  7  | await page.locator('#logo-events').click();
  8  | await page.locator('iframe').contentFrame().getByText('Drag me to my target')
  9  | await page.waitForTimeout(2000)
> 10 | await expect(page.locator('iframe').contentFrame().locator('#droppable')).toContainText('Dropped!');
     |                                                                           ^ Error: expect(locator).toContainText(expected) failed
  11 |     
  12 | })
```