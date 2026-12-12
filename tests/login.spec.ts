// tests/auth/login.spec.ts
import { test, expect } from '../../src/fixtures/test-fixtures';
import { invalidLogins } from '../../src/data/invalidLogins';

test.describe('Login', () => {
  test('valid login with a freshly registered user', async ({ loginPage, accountsPage, registeredUser }) => {
    await loginPage.open();
    await loginPage.login(registeredUsesr.username, registeredUser.password);
    await accountsPage.verifyLoggedIn();
  });

  for (const data of invalidLogins) {
    test(`invalid login: ${data.name}`, async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.login(data.username, data.password);
      await loginPage.verifyErrorMessage(data.error);
    });
  }
});