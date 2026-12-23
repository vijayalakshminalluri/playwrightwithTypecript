import test from "@playwright/test";

test.beforeAll(async()=>
{
    console.log('Before all tests');
})

test.beforeEach(async ({ page }) => {
    console.log('Before each test');
    
});

test('Test 1 - Verify title', async ({ page }) => {
    console.log("Test methods1")
});

test('Test 2 - Verify heading', async ({ page }) => {
    console.log("Test methods2")
});
test('Test 3 - Verify heading', async ({ page }) => {
    console.log("Test methods3")
});

test.afterEach(async () => {
    console.log('After each test');
});

test.afterAll(async () => {
    console.log('After all tests');
});