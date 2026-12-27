// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { getValidLoginCredentials } from '../test-data/PB-bankLoginData';

const authFile = 'playwright/.auth/user.json';

setup('log in once and save the session', async ({ page }) => {
  const { username, password } = getValidLoginCredentials();
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login(username, password);

  // Confirm login worked before saving, otherwise a bad session gets reused
  await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();

  await page.context().storageState({ path: authFile });
});