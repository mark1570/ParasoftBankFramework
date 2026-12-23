import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { getValidLoginCredentials } from '../test-data/PB-bankLoginData';

test.describe('Account Overview', () => {
  test('shows the account overview title and logout link', async ({ page }) => {
    const credentials = getValidLoginCredentials();
    const loginPage = new LoginPage(page);
    const accountOverview = new AccountsOverviewPage(page);

    // 1. Log in using the configured valid customer credentials.
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);

    // 2. Verify the Accounts Overview heading is visible.
    await accountOverview.verifyLoaded();

    // 3. Verify the Log Out link is visible without clicking it.
    await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
  });
});
