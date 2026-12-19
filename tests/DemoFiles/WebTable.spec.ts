import {test, expect} from '@playwright/test';
test('Table Demo', async ({page}) => {
    await page.goto('https://practicetestautomation.com/practice-test-table/');
   // const table=page.locator('//table[@id="courses_table"]');
   const table = page.locator('#courses_table');
   //count the number of rows in the table
   const rowCount = await table.locator('tbody tr').count();
    console.log(`Number of rows in the table: ${rowCount}`);

});

