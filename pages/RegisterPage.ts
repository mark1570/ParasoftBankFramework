// src/pages/RegisterPage.ts
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { User } from '../utils/userFactory';

export class RegisterPage extends BasePage {
  private readonly firstName = this.page.locator("[id='customer.firstName']");
  private readonly lastName = this.page.locator("[id='customer.lastName']");
  private readonly street = this.page.locator("[id='customer.address.street']");
  private readonly city = this.page.locator("[id='customer.address.city']");
  private readonly state = this.page.locator("[id='customer.address.state']");
  private readonly zipCode = this.page.locator("[id='customer.address.zipCode']");
  private readonly phone = this.page.locator("[id='customer.phoneNumber']");
  private readonly ssn = this.page.locator("[id='customer.ssn']");
  private readonly username = this.page.locator("[id='customer.username']");
  private readonly password = this.page.locator("[id='customer.password']");
  private readonly confirmPassword = this.page.locator('#repeatedPassword');
  private readonly registerButton = this.page.getByRole('button', { name: 'Register' });

  async open() {
    await this.navigateTo('register.htm');
  }

  async register(user: User) {
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.street.fill(user.street);
    await this.city.fill(user.city);
    await this.state.fill(user.state);
    await this.zipCode.fill(user.zipCode);
    await this.phone.fill(user.phone);
    await this.ssn.fill(user.ssn);
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.confirmPassword.fill(user.password);
    await this.registerButton.click();
    await expect(this.page.getByText('Your account was created successfully')).toBeVisible();
  }
}