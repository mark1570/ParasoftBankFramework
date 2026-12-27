import {test, expect} from '@playwright/test';
import { invalidLogins } from '../../test-data/loginData';
test('Login Practice page', async ({page}) => {
   await page.goto("https://practicetestautomation.com/practice-test-login/");
   await page.getByLabel("username").fill("student");
   await page.getByLabel("password").fill("Password123");
   await page.getByRole("button", {name: "Submit"}).click();
   expect(page.getByText("Logged In Successfully")).toBeVisible();

   //Dashboard assertions
   await expect(page.getByRole("link", {name: "Log out"})).toBeVisible();
   await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");

});

 for(const { username, password, error } of invalidLogins) {
    test(`Invalid login with username: ${username} and password: ${password}`, async ({ page }) => {
        await page.goto("https://practicetestautomation.com/practice-test-login/");
        await page.getByLabel("username").fill(username);
        await page.getByLabel("password").fill(password);
        await page.getByRole("button", { name: "Submit" }).click();
        await expect(page.locator('#error').getByText(error)).toBeVisible();
    });
    

    
}
