import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { getValidLoginCredentials, invalidLogins } from '../test-data/PB-bankLoginData';
test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('valid login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const accountsPage = new AccountsOverviewPage(page);
    const validUser = getValidLoginCredentials();
    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);
    await accountsPage.verifyLoaded();
  });

  for (const data of invalidLogins) {
    test(`invalid login: ${data.name}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.open();
      await loginPage.login(data.username, data.password);
      await loginPage.verifyErrorMessage(data.error);
    });
  }
});