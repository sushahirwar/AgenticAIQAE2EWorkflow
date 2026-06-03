import { expect, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItemName = '.inventory_item_name';
  readonly addToCartButton = 'button[id^="add-to-cart"]';
  readonly cartLink = '.shopping_cart_link';
  readonly cartBadge = '.shopping_cart_badge';

  constructor(page: Page) {
    this.page = page;
  }

  async addProductToCart(productName: string) {
    const productCard = this.page.locator('.inventory_item').filter({ hasText: productName });
    await expect(productCard).toBeVisible();
    const addButton = productCard.locator('button[id^="add-to-cart"]');
    await expect(addButton).toBeVisible();
    await addButton.click();
  }

  async openCart() {
    await this.page.click(this.cartLink);
    await this.page.waitForURL(/cart.html/);
  }

  async expectCartBadge(count: number) {
    await expect(this.page.locator(this.cartBadge)).toHaveText(String(count));
  }

  async expectProductVisible(productName: string) {
    await expect(this.page.locator(this.inventoryItemName).filter({ hasText: productName })).toBeVisible();
  }
}
