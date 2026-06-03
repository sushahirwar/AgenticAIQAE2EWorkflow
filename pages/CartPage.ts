import { expect, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems = '.cart_item';
  readonly cartItemName = '.inventory_item_name';
  readonly itemPrice = '.inventory_item_price';
  readonly checkoutButton = '#checkout';
  readonly continueShoppingButton = '#continue-shopping';

  constructor(page: Page) {
    this.page = page;
  }

  async expectProductInCart(productName: string) {
    await expect(this.page.locator(this.cartItems).filter({ hasText: productName })).toBeVisible();
  }

  async expectItemCount(count: number) {
    await expect(this.page.locator(this.cartItems)).toHaveCount(count);
  }

  async continueToCheckout() {
    await expect(this.page.locator(this.checkoutButton)).toBeVisible();
    await this.page.click(this.checkoutButton);
  }

  async continueShopping() {
    await expect(this.page.locator(this.continueShoppingButton)).toBeVisible();
    await this.page.click(this.continueShoppingButton);
  }
}
