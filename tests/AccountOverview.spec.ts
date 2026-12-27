// tests/accountOverview.spec.ts
import { test, expect } from '@playwright/test';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';

test.describe('Account Overview', () => {
  test('opens directly without using the login screen', async ({ page }) => {
    const accountOverview = new AccountsOverviewPage(page);

    await page.goto('overview.htm'); // already authenticated

    await accountOverview.verifyLoaded();
    await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
    
  });
});