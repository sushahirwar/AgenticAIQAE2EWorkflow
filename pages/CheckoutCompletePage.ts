import { expect, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly completeHeader = '.complete-header';
  readonly backHomeButton = '#back-to-products';
  readonly completeText = '.complete-text';

  constructor(page: Page) {
    this.page = page;
  }

  async expectCompletePage() {
    await expect(this.page.locator(this.completeHeader)).toHaveText('Thank you for your order!');
  }

  async backHome() {
    await this.page.click(this.backHomeButton);
  }

  async expectCompleteText(message: string) {
    await expect(this.page.locator(this.completeText)).toHaveText(message);
  }
}
