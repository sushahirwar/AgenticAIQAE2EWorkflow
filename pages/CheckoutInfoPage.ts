import { expect, Page } from '@playwright/test';

export class CheckoutInfoPage {
  readonly page: Page;
  readonly firstNameInput = '#first-name';
  readonly lastNameInput = '#last-name';
  readonly postalCodeInput = '#postal-code';
  readonly continueButton = '#continue';
  readonly cancelButton = '#cancel';
  readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    this.page = page;
  }

  async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
    await expect(this.page.locator(this.firstNameInput)).toBeVisible();
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.postalCodeInput, postalCode);
  }

  async continue() {
    await expect(this.page.locator(this.continueButton)).toBeVisible();
    await this.page.click(this.continueButton);
  }

  async cancel() {
    await this.page.click(this.cancelButton);
  }

  async expectError(message: string) {
    await expect(this.page.locator(this.errorMessage)).toHaveText(message);
  }
}
