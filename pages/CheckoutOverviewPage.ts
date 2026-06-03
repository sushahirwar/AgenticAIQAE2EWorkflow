import { expect, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly itemTotal = '.summary_subtotal_label';
  readonly taxLabel = '.summary_tax_label';
  readonly totalLabel = '.summary_total_label';
  readonly finishButton = '#finish';
  readonly cancelButton = '#cancel';

  constructor(page: Page) {
    this.page = page;
  }

  async expectOverviewVisible() {
    await expect(this.page.locator(this.finishButton)).toBeVisible();
  }

  async finishOrder() {
    await this.page.click(this.finishButton);
  }

  async cancel() {
    await this.page.click(this.cancelButton);
  }

  async expectItemTotal(expected: string) {
    await expect(this.page.locator(this.itemTotal)).toContainText(expected);
  }

  async expectTaxVisible() {
    await expect(this.page.locator(this.taxLabel)).toBeVisible();
  }

  async expectTotalVisible() {
    await expect(this.page.locator(this.totalLabel)).toBeVisible();
  }
}
