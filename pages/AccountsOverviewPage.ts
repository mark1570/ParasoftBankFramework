import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountsOverviewPage extends BasePage {
  private title = this.page.getByRole('heading', { name: 'Accounts Overview' });

  constructor(page: Page) {
    super(page);
  }

  async verifyLoaded() {
    await expect(this.title).toBeVisible();
  }

  async logout() {
    await this.page.getByRole('link', { name: 'Log Out' }).click();
  }
}