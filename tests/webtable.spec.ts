import test from "@playwright/test";

test("Handlinh webtables", async({page})=>
{
    await page.goto('https://qa-practice.netlify.app/web-table')
    await page.waitForTimeout(2000)
    const tbname= page.locator('#peopleTable')
     // To get Header names
     const headers = await tbname.locator('thead th').allInnerTexts();
    console.log(`Table Headers:${headers}`);
    // get all rows from table
    const allrows=  tbname.locator('tr')
    const row_count =await allrows.count()
    console.log(`no of rows: ${row_count}`)
    // iterate all rows
    for(let i=0;i<row_count;i++)
    {
        // get all cells(columns) from td tag
        const cells=await allrows.nth(i).locator('td').allInnerTexts()
        console.log(`Row: ${i} :: Cells: ${cells}`);
    }
})


test("Print complete web table", async ({ page }) => {

    await page.goto('https://qa-practice.netlify.app/web-table');

    const table = page.locator('#peopleTable');

    // Get headers
    const headers = await table.locator('thead th').allInnerTexts();

    // Print headers
    console.log(headers.join('\t'));

    // Get all rows
    const rows = table.locator('tbody tr');

    const row_count = await rows.count();

    // Iterate through rows
    for (let i = 0; i < row_count; i++) {

        const cells = await rows.nth(i).locator('td').allInnerTexts();

        // Skip empty rows
        if (cells.length === 0) {
            continue;
        }

        console.log(cells.join('\t'));
    }

});

test("Handling specific row",async({page})=>
{
    await page.goto('https://qa-practice.netlify.app/web-table');
    await page.waitForTimeout(2000)
     const table = await page.locator('#peopleTable tbody');
     const row=table.locator('tr').filter(
        {
            hasText:"Bobby"
        }
     )
      console.log(await row.allInnerTexts())

})
test(" using dynamic table row",async({page})=>
{
    await page.goto('https://qa-practice.netlify.app/dynamic-table');
    await page.waitForTimeout(2000)
     const table = await page.locator('#data-table tbody');
     const row=table.locator('tr').nth(5).filter(
        {
            hasText:/example.com/
        }
     )
      console.log(await row.allInnerTexts())
     
})

test(" complete  table ",async({page})=>
{
   await page.goto('https://qa-practice.netlify.app/web-table');
    await page.waitForTimeout(2000)
     const table = await page.locator('#peopleTable tbody');
     // getting all rows
    const row=table.locator('tr')
    const count= await row.count()
    console.log(count)
    for(let i=0;i<count;i++)
        {
            console.log(`Row ${i}:`,
            await row.nth(i).allInnerTexts())
        }

})