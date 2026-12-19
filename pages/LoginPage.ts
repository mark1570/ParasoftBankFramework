
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

  // 1. Declare Page and Locators
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  // 2. Constructor
  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator("input[name='username']");
    this.passwordInput = page.locator("input[name='password']");
    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.errorMessage = page.locator('#rightPanel .error');
  }

  // 3. Navigate to Login Page
  async open() {
    await this.page.goto('/index.htm');
  }

  // 4. Login Method
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // 5. Verify Successful Login
  async verifyLoginSuccess() {
    await expect(this.page.locator('#rightPanel'))
      .toContainText('Accounts Overview');
  }

  // 6. Verify Invalid Login
  async verifyErrorMessage(expectedMessage: string) {
    await expect(this.errorMessage).toHaveText(expectedMessage);
  }
}
