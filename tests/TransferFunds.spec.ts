// tests/transferFunds.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';
import { getValidLoginCredentials } from '../test-data/PB-bankLoginData';

test.describe('Transfer Funds', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  let transferPage: TransferFundsPage;
  let from: string;
  let to: string;

  test.beforeEach(async ({ page }) => {
    const credentials = getValidLoginCredentials();
    const loginPage = new LoginPage(page);
    transferPage = new TransferFundsPage(page);

    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
    await transferPage.navigateTo('transfer.htm');
    await transferPage.verifyLoaded();

    const ids = await transferPage.getAccountIds();
    from = ids[0];
    to = ids[ids.length - 1];
  });

  test('transfers a valid amount', async () => {
    await transferPage.transferFunds('10', from, to);
    await transferPage.verifyTransferSuccess();
  });

  test('shows error for empty amount', async () => {
    await transferPage.transferFunds('', from, to);
    await transferPage.verifyTransferError();
  });

  test('shows error for non-numeric amount', async () => {
    await transferPage.transferFunds('abc', from, to);
    await transferPage.verifyTransferError();
  });

  test('rejects negative amount', async () => {
    test.fail(); // known gap: the app has no check for this
    await transferPage.transferFunds('-10', from, to);
    await transferPage.verifyTransferError();
  });
});