import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TransferFundsPage extends BasePage {
  private title = this.page.getByRole('heading', { name: 'Transfer Funds' });

  constructor(page: Page) {
    super(page);
  }

   async transferFunds(amount: string, fromAccount: string, toAccount: string) {
    await this.page.getByLabel('Amount').fill(amount);
    await this.page.getByLabel('From Account').selectOption(fromAccount);
    await this.page.getByLabel('To Account').selectOption(toAccount);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }

  async verifyTransferSuccess() {
    await expect(this.page.getByText('Transfer Complete!')).toBeVisible();
  }

  async verifyLoaded() {
    await expect(this.title).toBeVisible();
  } 

}