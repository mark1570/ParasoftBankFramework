// tests/login.spec.ts
import { test } from '../src/fixtures/testFixture';

const invalidLogins = [
  {
    name: 'invalid credentials',
    username: 'invalid-user',
    password: 'invalid-password',
    error: 'Invalid username or password.',
  },
];

test.describe('Login', () => {
  test('valid login with a freshly registered user', async ({ loginPage, accountsPage, registeredUser }) => {
    await loginPage.open();
    await loginPage.login(registeredUser.username, registeredUser.password);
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