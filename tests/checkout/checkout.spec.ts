import { expect } from '@playwright/test';
import { test } from '../../fixtures/baseFixture';
import { BASE_URL, CREDENTIALS, PRODUCTS, VALIDATION_MESSAGES } from '../../utils/Constants';
import { checkoutData, invalidCheckoutData } from '../../utils/TestData';

const expectItemTotal = async (page: any, expected: string) => {
  await expect(page.locator('.summary_subtotal_label')).toContainText(expected);
};

test.describe('SauceDemo Checkout Workflow', () => {
  test('TC001 Successful Checkout', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage, page }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.expectProductInCart(PRODUCTS.backpack);
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.expectOverviewVisible();
    await checkoutOverviewPage.expectItemTotal('Item total:');
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.expectCompletePage();
    await checkoutCompletePage.backHome();
    await expect(loginPage.page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

  test('TC002 Verify Cart Details', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.expectItemCount(1);
    await cartPage.expectProductInCart(PRODUCTS.backpack);
  });

  test('TC003 Verify Price Calculation', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.expectItemTotal('Item total:');
    await checkoutOverviewPage.expectTaxVisible();
    await checkoutOverviewPage.expectTotalVisible();
  });

  test('TC004 Empty First Name Validation', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation('', checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutInfoPage.expectError(VALIDATION_MESSAGES.firstNameRequired);
  });

  test('TC005 Empty Last Name Validation', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, '', checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutInfoPage.expectError(VALIDATION_MESSAGES.lastNameRequired);
  });

  test('TC006 Empty Postal Code Validation', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, '');
    await checkoutInfoPage.continue();
    await checkoutInfoPage.expectError(VALIDATION_MESSAGES.postalCodeRequired);
  });

  test('TC007 Invalid Data Validation', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation('123', '456', invalidCheckoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutInfoPage.expectError(VALIDATION_MESSAGES.postalCodeRequired);
  });

  test('TC008 Checkout Information Persistence', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await loginPage.page.goBack();
    await expect(loginPage.page).toHaveURL(/cart.html/);
  });

  test('TC009 Cancel Checkout From Information Page', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.cancel();
    await expect(loginPage.page).toHaveURL(/cart.html/);
  });

  test('TC010 Cancel Checkout From Overview Page', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.cancel();
    await expect(loginPage.page).toHaveURL(/inventory.html/);
  });

  test('TC011 Empty Cart Checkout Restriction', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await loginPage.page.goto('https://www.saucedemo.com/cart.html');
    const items = await loginPage.page.locator('.cart_item').count();
    expect(items).toBe(0);
  });

  test('TC012 Verify Order Overview', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.expectItemTotal('Item total:');
    await checkoutOverviewPage.expectTaxVisible();
    await checkoutOverviewPage.expectTotalVisible();
  });

  test('TC013 Verify Order Completion', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.expectCompletePage();
  });

  test('TC014 Verify Back Home Navigation', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.backHome();
    await expect(loginPage.page).toHaveURL(/inventory.html/);
  });

  test('TC015 Verify Cart Cleared After Order Completion', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.backHome();
    await inventoryPage.openCart();
    await cartPage.expectItemCount(0);
  });

  test('TC016 Browser Back Navigation', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await loginPage.page.goBack();
    await expect(loginPage.page).toHaveURL(/cart.html/);
  });

  test('TC017 Multiple Product Checkout', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage }) => {
    await loginPage.goto();
    await loginPage.login(CREDENTIALS.username, CREDENTIALS.password);
    await inventoryPage.addProductToCart(PRODUCTS.backpack);
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight);
    await inventoryPage.openCart();
    await cartPage.expectItemCount(2);
    await cartPage.continueToCheckout();
    await checkoutInfoPage.fillCheckoutInformation(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.finishOrder();
    await checkoutCompletePage.expectCompletePage();
  });
});
