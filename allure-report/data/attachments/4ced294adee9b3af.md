# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Multiframes.spec.ts >> Handling mutiframes
- Location: tests\Multiframes.spec.ts:3:1

# Error details

```
Test timeout of 80000ms exceeded.
```

```
Error: locator.fill: Test timeout of 80000ms exceeded.
Call log:
  - waiting for locator('#Multiple>iframe').contentFrame().locator('col-xs-6 col-xs-offset-5').contentFrame().locator('[type="text"]').last()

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
        - generic [ref=e62]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e64]: Discover more
          - link "Iframe testing guide" [ref=e65] [cursor=pointer]
          - link "Test automation tools" [ref=e70] [cursor=pointer]
          - link "Automation testing services" [ref=e75] [cursor=pointer]
          - link "Website development services" [ref=e80] [cursor=pointer]
          - link "Browser compatibility testing" [ref=e85] [cursor=pointer]
          - link "Iframe integration solutions" [ref=e90] [cursor=pointer]
          - link "QA testing platforms" [ref=e95] [cursor=pointer]
          - link "Robotic process automation" [ref=e100] [cursor=pointer]
      - insertion [ref=e107]:
        - generic [ref=e110]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e112]: Discover more
          - link "Software testing courses" [ref=e113] [cursor=pointer]
          - link "Try Dev Tools" [ref=e118] [cursor=pointer]
          - link "Try Cloud Tools" [ref=e123] [cursor=pointer]
          - link "Selenium testing tutorials" [ref=e128] [cursor=pointer]
          - link "Selenium automation framework" [ref=e133] [cursor=pointer]
          - link "Source Robotics" [ref=e138] [cursor=pointer]
          - link "Web testing tools" [ref=e143] [cursor=pointer]
          - link "Browser support testing" [ref=e148] [cursor=pointer]
      - insertion [ref=e155]:
        - generic [ref=e158]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e160]: Discover more
          - link "Automation testing tools" [ref=e161] [cursor=pointer]
          - link "Automated testing services" [ref=e166] [cursor=pointer]
          - link "Nested iframe solutions" [ref=e171] [cursor=pointer]
          - link "Automation demo website" [ref=e176] [cursor=pointer]
          - link "Automation testing platform" [ref=e181] [cursor=pointer]
          - link "Register for automation" [ref=e186] [cursor=pointer]
          - link "Testing consultancy services" [ref=e191] [cursor=pointer]
          - link "Learn to Code" [ref=e196] [cursor=pointer]
      - insertion [ref=e203]:
        - generic [ref=e206]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e208]: Discover more
          - link "Test automation training" [ref=e209] [cursor=pointer]
          - link "Compare Broadband" [ref=e214] [cursor=pointer]
          - link "Automation project templates" [ref=e219] [cursor=pointer]
          - link "Compare Browsers" [ref=e224] [cursor=pointer]
          - link "Software QA services" [ref=e229] [cursor=pointer]
          - link "Selenium WebDriver training" [ref=e234] [cursor=pointer]
          - link "Web application testing" [ref=e239] [cursor=pointer]
          - link "Continuous integration services" [ref=e244] [cursor=pointer]
      - generic [ref=e252]:
        - generic [ref=e253]:
          - text: "\"@ 2016\""
          - link "Automation Testing" [ref=e254] [cursor=pointer]:
            - /url: "#"
          - text: "\"All Rights Reserved.\""
        - generic [ref=e255]:
          - link "" [ref=e256] [cursor=pointer]:
            - /url: https://www.facebook.com/automationtesting2016/
          - link "" [ref=e258] [cursor=pointer]:
            - /url: https://twitter.com/krishnasakinala
          - link "" [ref=e260] [cursor=pointer]:
            - /url: https://www.linkedin.com/nhome/?trk=hb_signin
          - link "" [ref=e262] [cursor=pointer]:
            - /url: https://plus.google.com/105286300926085335367
          - link "" [ref=e264] [cursor=pointer]:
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
  13 |      const innerframe=outerframe.frameLocator('col-xs-6 col-xs-offset-5')
> 14 |      await  innerframe.locator('[type="text"]').last().fill('Selenium')
     |                                                        ^ Error: locator.fill: Test timeout of 80000ms exceeded.
  15 |      await expect(innerframe.locator('[type="text"]').last()).toHaveValue('Selenium')
  16 | })
  17 | 
  18 | 
```