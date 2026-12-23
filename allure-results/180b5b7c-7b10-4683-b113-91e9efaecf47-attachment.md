# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: webtable.spec.ts >> Handlinh webtables
- Location: tests\webtable.spec.ts:3:1

# Error details

```
Error: locator.innerText: Error: strict mode violation: locator('#peopleTable tbody').locator('tr').first().locator('td') resolved to 3 elements:
    1) <td>Mark</td> aka getByRole('cell', { name: 'Mark' }).first()
    2) <td>Otto</td> aka getByRole('cell', { name: 'Otto' })
    3) <td>mo@email.com</td> aka getByRole('cell', { name: 'mo@email.com' })

Call log:
  - waiting for locator('#peopleTable tbody').locator('tr').first().locator('td')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - heading [level=3] [ref=e5]:
      - link "QA Practice" [ref=e6] [cursor=pointer]:
        - /url: /
    - list [ref=e7]:
      - listitem [ref=e8]:
        - link "Ecommerce - Login, Add to Cart, Submit order, Logout" [ref=e9] [cursor=pointer]:
          - /url: /auth_ecommerce
      - listitem [ref=e10]:
        - link "Spot the BUGS CHALLENGE" [ref=e11] [cursor=pointer]:
          - /url: /bugs-form
      - listitem [ref=e12]:
        - link "GraphQL Testing" [ref=e13] [cursor=pointer]:
          - /url: /graphql-testing
      - listitem [ref=e14]:
        - link "API Testing" [ref=e15] [cursor=pointer]:
          - /url: /api-testing
      - listitem [ref=e16]:
        - link "Products List - Shop" [ref=e17] [cursor=pointer]:
          - /url: /products_list
      - listitem [ref=e18]:
        - link "Intercept API Request" [ref=e19] [cursor=pointer]:
          - /url: /fetch-api
      - listitem [ref=e20]:
        - link "Visual Testing - GIF Page" [ref=e21] [cursor=pointer]:
          - /url: /visual
      - listitem [ref=e22]:
        - link "Forms" [ref=e23] [cursor=pointer]:
          - /url: "#homeSubmenu"
      - listitem [ref=e24]:
        - link "Buttons" [ref=e25] [cursor=pointer]:
          - /url: "#pageSubmenu"
      - listitem [ref=e26]:
        - link "New Tab / Window" [ref=e27] [cursor=pointer]:
          - /url: "#browserSubmenu"
      - listitem [ref=e28]:
        - link "Btn Actions" [ref=e29] [cursor=pointer]:
          - /url: "#actionsSubmenu"
      - listitem [ref=e30]:
        - link "Tables" [ref=e31] [cursor=pointer]:
          - /url: "#tables"
      - listitem [ref=e32]:
        - link "Dropdowns" [ref=e33] [cursor=pointer]:
          - /url: /dropdowns
      - listitem [ref=e34]:
        - link "Iframes" [ref=e35] [cursor=pointer]:
          - /url: /iframe
      - listitem [ref=e36]:
        - link "Alerts" [ref=e37] [cursor=pointer]:
          - /url: /alerts
      - listitem [ref=e38]:
        - link "File Upload" [ref=e39] [cursor=pointer]:
          - /url: /file-upload
      - listitem [ref=e40]:
        - link "Date Pickers" [ref=e41] [cursor=pointer]:
          - /url: /calendar
      - listitem [ref=e42]:
        - link "Loader" [ref=e43] [cursor=pointer]:
          - /url: /loader
      - listitem [ref=e44]:
        - link "Pagination" [ref=e45] [cursor=pointer]:
          - /url: /pagination
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "RV - Website" [ref=e48] [cursor=pointer]:
          - /url: https://razvanvancea.ro/
      - listitem [ref=e49]:
        - link "Let's connect - LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/razvanvancea/
      - listitem [ref=e51]:
        - link "Learn with RV - YouTube" [ref=e52] [cursor=pointer]:
          - /url: https://youtube.com/learnwithrv
  - generic [ref=e53]:
    - navigation [ref=e54]:
      - generic [ref=e55]:
        - button [ref=e56] [cursor=pointer]
        - list [ref=e61]:
          - listitem [ref=e62]:
            - link "Home" [ref=e63] [cursor=pointer]:
              - /url: /
          - listitem [ref=e64]:
            - link "Contact" [ref=e65] [cursor=pointer]:
              - /url: /contact-us
    - heading "Table Example" [level=2] [ref=e66]
    - table [ref=e67]:
      - rowgroup [ref=e68]:
        - row [ref=e69]:
          - columnheader "#" [ref=e70]
          - columnheader "First" [ref=e71]
          - columnheader "Last" [ref=e72]
          - columnheader "Email" [ref=e73]
      - rowgroup [ref=e74]:
        - row [ref=e75]:
          - rowheader "1" [ref=e76]
          - cell "Mark" [ref=e77]
          - cell "Otto" [ref=e78]
          - cell "mo@email.com" [ref=e79]
        - row [ref=e80]:
          - rowheader "2" [ref=e81]
          - cell "Jacob" [ref=e82]
          - cell "Thornton" [ref=e83]
          - cell "jacob_t@yahoo.com" [ref=e84]
        - row [ref=e85]:
          - rowheader "3" [ref=e86]
          - cell "Larry" [ref=e87]
          - cell "Bow" [ref=e88]
          - cell "lbow@gmail.com" [ref=e89]
        - row [ref=e90]:
          - rowheader "4" [ref=e91]
          - cell "Bobby" [ref=e92]
          - cell "Spencer" [ref=e93]
          - cell "bobby_23@gmail.com" [ref=e94]
        - row [ref=e95]:
          - rowheader "5" [ref=e96]
          - cell "Mark" [ref=e97]
          - cell "Icarus" [ref=e98]
          - cell "el_icarus@yahoo.com" [ref=e99]
```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test("Handlinh webtables", async({page})=>
  4  | {
  5  |     await page.goto('https://qa-practice.netlify.app/web-table')
  6  |     await page.waitForTimeout(2000)
  7  |     const tbname= page.locator('#peopleTable tbody')
  8  |     // get all rows from table
  9  |     const allrows=  tbname.locator('tr')
  10 |     const row_count =await allrows.count()
  11 |     console.log(`no of rows: ${row_count}`)
  12 |     // iterate all rows
  13 |     for(let i=0;i<row_count;i++)
  14 |     {
  15 |         // get all cells(columns) from td tag
> 16 |         const cells=await allrows.nth(i).locator('td').innerText()
     |                                                        ^ Error: locator.innerText: Error: strict mode violation: locator('#peopleTable tbody').locator('tr').first().locator('td') resolved to 3 elements:
  17 |         console.log(`Row: ${i} :: Cells: ${cells}`);
  18 |     }
  19 | })
```