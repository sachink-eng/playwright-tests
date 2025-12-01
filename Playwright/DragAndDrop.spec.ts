import {test,expect} from '@playwright/test';

test("Drag and Drop Action", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const source = await page.locator('[id="draggable"]');
    const target = await page.locator('[id="droppable"]');

    await source.dragTo(target);

    await page.waitForTimeout(3000); // Wait to observe the result
})
 


test("Keyboard Actions on Mac", async ({ page }) => {
  await page.goto("https://gotranscript.com/text-compare");

  const text1 = page.locator('[name="text1"]');

  // Fill text
  await text1.fill('Hello World');

  // Select All + Copy (Meta = Command key on Mac)
  await page.keyboard.press('Meta+A');
  await page.keyboard.press('Meta+C');

  // Move focus to next input
  await page.keyboard.press('Tab');

  // Paste copied text
  await page.keyboard.press('Meta+V');

  // Optional: verify the text was copied
  const text2 = page.locator('[name="text2"]');
  await expect(text2).toHaveValue('Hello World');
});



test.only("File Upload Test", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const uploadfile = page.locator('[id="singleFileInput"]');
    await uploadfile.setInputFiles('Playwright/Screenshot 2025-12-01 at 2.34.13 PM.png')

    await page.waitForTimeout(3000); // Wait to observe the result
})
