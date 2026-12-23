# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Multiframes.spec.ts >> Handling mutiframes
- Location: tests\Multiframes.spec.ts:3:1

# Error details

```
Error: locator.fill: Unexpected token "=" while parsing css selector ".class="row"". Did you mean to CSS.escape it?
Call log:
  - waiting for #Multiple>iframe >> internal:control=enter-frame >> .class="row" >> internal:control=enter-frame >> [type="text"] >> nth=-1

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: http://www.automationtesting.in
        - img "image not displaying" [ref=e8]
      - heading "Automation Demo Site" [level=1] [ref=e10]
    - navigation [ref=e11]:
      - list [ref=e14]:
        - listitem [ref=e15]:
          - link "Home" [ref=e16] [cursor=pointer]:
            - /url: Index.html
        - listitem [ref=e17]:
          - link "Register" [ref=e18] [cursor=pointer]:
            - /url: Register.html
        - listitem [ref=e19]:
          - link "WebTable" [ref=e20] [cursor=pointer]:
            - /url: WebTable.html
        - listitem [ref=e21]:
          - link "SwitchTo" [ref=e22] [cursor=pointer]:
            - /url: SwitchTo.html
          - generic [ref=e23]: 
        - listitem [ref=e24]:
          - link "Widgets" [ref=e25] [cursor=pointer]:
            - /url: Widgets.html
          - generic [ref=e26]: 
        - listitem [ref=e27]:
          - link "Interactions" [ref=e28] [cursor=pointer]:
            - /url: Interactions.html
          - generic [ref=e29]: 
        - listitem [ref=e30]:
          - link "Video" [ref=e31] [cursor=pointer]:
            - /url: SwitchTo.html
          - generic [ref=e32]: 
        - listitem [ref=e33]:
          - link "WYSIWYG" [ref=e34] [cursor=pointer]:
            - /url: WYSIWYG.html
          - generic [ref=e35]: 
        - listitem [ref=e36]:
          - link "More" [ref=e37] [cursor=pointer]:
            - /url: "#"
          - generic [ref=e38]: 
        - listitem [ref=e39]:
          - link "Practice Site" [ref=e40] [cursor=pointer]:
            - /url: http://practice.automationtesting.in/
  - generic [ref=e41]:
    - generic [ref=e45]:
      - list [ref=e48]:
        - listitem [ref=e49]:
          - link "Single Iframe" [ref=e50] [cursor=pointer]:
            - /url: "#Single"
        - listitem [ref=e51]:
          - link "Iframe with in an Iframe" [expanded] [active] [ref=e52]:
            - /url: "#Multiple"
      - iframe [ref=e54]:
        - generic [ref=f2e4]:
          - heading "Nested iFrames" [level=5] [ref=f2e5]
          - iframe [ref=f2e6]:
            - generic [ref=f3e3]:
              - heading "iFrame Demo" [level=5] [ref=f3e4]
              - textbox [ref=f3e7]
    - generic [ref=e56]:
      - insertion [ref=e59]:
        - iframe [ref=e61]
      - insertion [ref=e64]:
        - iframe [ref=e66]
      - insertion [ref=e69]:
        - iframe [ref=e71]
      - insertion [ref=e74]:
        - iframe [ref=e76]
      - generic [ref=e80]:
        - generic [ref=e81]:
          - text: "\"@ 2016\""
          - link "Automation Testing" [ref=e82] [cursor=pointer]:
            - /url: "#"
          - text: "\"All Rights Reserved.\""
        - generic [ref=e83]:
          - link "" [ref=e84] [cursor=pointer]:
            - /url: https://www.facebook.com/automationtesting2016/
          - link "" [ref=e86] [cursor=pointer]:
            - /url: https://twitter.com/krishnasakinala
          - link "" [ref=e88] [cursor=pointer]:
            - /url: https://www.linkedin.com/nhome/?trk=hb_signin
          - link "" [ref=e90] [cursor=pointer]:
            - /url: https://plus.google.com/105286300926085335367
          - link "" [ref=e92] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCmQRa3pWM9zsB474URz8ESg
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test("Handling mutiframes", async({page})=>
  4  | {
  5  |     await page.goto('https://demo.automationtesting.in/Frames.html')
  6  |     await page.waitForTimeout(2000)
  7  |     const frame=page.frameLocator('#singleframe')
  8  |     await frame.locator('[type="text"]').first().fill('Testing')
  9  |      await expect(frame.locator('[type="text"]').first()).toHaveValue('Testing')
  10 |      await page.waitForTimeout(2000)
  11 |      await page.locator('.analystic').last().click()
  12 |      const outerframe= await page.frameLocator('#Multiple>iframe')
  13 |      const innerframe=outerframe.frameLocator('.class="row"')
> 14 |      await  innerframe.locator('[type="text"]').last().fill('Selenium')
     |                                                        ^ Error: locator.fill: Unexpected token "=" while parsing css selector ".class="row"". Did you mean to CSS.escape it?
  15 |      await expect(innerframe.locator('[type="text"]').last()).toHaveValue('Selenium')
  16 | })
  17 | 
  18 | 
```