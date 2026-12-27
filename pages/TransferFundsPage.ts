// pages/TransferFundsPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TransferFundsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async verifyLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Transfer Funds' })).toBeVisible();
    // wait until the account dropdown is filled
    await expect(this.page.locator('#fromAccountId option').first()).toBeAttached();
  }

  async getAccountIds() {
    return this.page.locator('#fromAccountId option').allTextContents();
  }

  async transferFunds(amount: string, fromAccount: string, toAccount: string) {
    await this.page.locator('#amount').fill(amount);
    await this.page.locator('#fromAccountId').selectOption(fromAccount);
    await this.page.locator('#toAccountId').selectOption(toAccount);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }

  async verifyTransferSuccess() {
    await expect(this.page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();
  }

  async verifyTransferError() {
    await expect(this.page.getByRole('heading', { name: 'Error!' })).toBeVisible();
  }
}