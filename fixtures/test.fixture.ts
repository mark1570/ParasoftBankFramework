// src/fixtures/test-fixtures.ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { createUser, User } from '../utils/userFactory';

type Fixtures = {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  accountsPage: AccountsOverviewPage;
  registeredUser: User;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  registerPage: async ({ page }, use) => { await use(new RegisterPage(page)); },
  accountsPage: async ({ page }, use) => { await use(new AccountsOverviewPage(page)); },

  // Registers a brand-new user, logs out, and hands the credentials to the test
  registeredUser: async ({ registerPage, accountsPage }, use) => {
    const user = createUser();
    await registerPage.open();
    await registerPage.register(user);   // ParaBank auto-logs you in after registering
    await accountsPage.logout();
    await use(user);
  },
});

export { expect } from '@playwright/test';