import { test, expect, Page } from '@playwright/test';

let page: Page;

test.beforeEach(async ({browser})=>{

    page = await browser.newPage();
    await page.goto("https://demoblaze.com/");
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('Sachin');
    await page.locator('#loginpassword').fill('Sachin@123');
    await page.locator('//button[text()="Log in"]').click();

});

test("Product count", async ({ page }) => {

    const allProducts = await page.$$('[class="card h-100"]');
    console.log("Total producrs found:"+ allProducts.length);
    await expect(allProducts).toHaveLength(9);

    
test("Add product to cart", async ({page})=>{
    await page.locator('//a[text()="Samsung galaxy s6"]')
})

    await page.waitForTimeout(3000);
});
