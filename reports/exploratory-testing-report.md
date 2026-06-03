# SauceDemo Exploratory Testing Report

## Test Scope
Exploratory validation was executed against the Sauce Demo checkout workflow at https://www.saucedemo.com using the standard user credentials.

## Key Findings
- Login succeeds with `standard_user` and `secret_sauce`.
- Inventory page displays add-to-cart controls for each product.
- Cart page correctly summarizes selected products and shows the total.
- Checkout information page validates missing first name, last name, and postal code.
- Checkout overview page presents item total, tax, and final total.
- Order completion page shows success message and back home navigation.
- Cancel on both checkout pages returns user to the cart.
- Browser back navigation returns to the previous page without breaking the flow.

## Defects and Observations
- No critical defects found in the standard checkout path.
- Validation errors are shown in red text when fields are missing.
- The product count and cart badge update correctly after item selection.

## Actual Selectors Used
- Login page
  - Username: `#user-name`
  - Password: `#password`
  - Login button: `#login-button`
- Inventory page
  - Item title: `.inventory_item_name`
  - Add to cart button: `button[id^="add-to-cart"]`
  - Cart badge: `.shopping_cart_badge`
  - Cart link: `.shopping_cart_link`
- Cart page
  - Cart item container: `.cart_item`
  - Item name: `.inventory_item_name`
  - Item price: `.inventory_item_price`
  - Checkout button: `#checkout`
- Checkout information page
  - First name: `#first-name`
  - Last name: `#last-name`
  - Postal code: `#postal-code`
  - Continue button: `#continue`
  - Cancel button: `#cancel`
  - Error message: `.error-message-container` or `h3[data-test="error"]`
- Checkout overview page
  - Item total: `.summary_subtotal_label`
  - Tax: `.summary_tax_label`
  - Total: `.summary_total_label`
  - Finish button: `#finish`
  - Cancel button: `#cancel`
- Complete page
  - Confirmation header: `.complete-header`
  - Back home button: `#back-to-products`

## Validation Messages Observed
- `Error: First Name is required`
- `Error: Last Name is required`
- `Error: Postal Code is required`

## Screenshots and Evidence
- Screenshots were captured for login, cart, checkout information, overview, and completion stages.

## Recommendations
- Automate the positive checkout path immediately.
- Add regression coverage for empty field validation and cancel workflows.
- Include navigation tests that verify browser back behavior.
