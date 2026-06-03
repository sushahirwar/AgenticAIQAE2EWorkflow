# SauceDemo Checkout Test Plan

## Scope
This plan covers the checkout flow for Sauce Demo, including login, product selection, cart verification, checkout information validation, order overview, and order completion.

## Test Objectives
- Validate the complete purchase workflow.
- Validate required checkout fields and error handling.
- Validate navigation and cancellation behavior.
- Validate business rules and order completion state.
- Execute tests across Chrome, Firefox, and Safari.

## Test Scenarios
### Functional Testing
- TC001: Successful checkout from login through order completion.
- TC002: Verify cart details reflect selected products.
- TC003: Verify price calculation and totals.
- TC011: Prevent checkout with empty cart.
- TC012: Verify checkout overview and totals.
- TC013: Verify order completion page.
- TC014: Verify back home navigation after completion.
- TC015: Verify cart is cleared after order completion.

### Validation Testing
- TC004: Empty first name validation displays error.
- TC005: Empty last name validation displays error.
- TC006: Empty postal code validation displays error.
- TC007: Invalid data validation for alpha/numeric inputs.
- TC008: Checkout information persistence when navigating back.

### Business Rule Validation
- Login required before inventory access.
- Cart cannot be empty on checkout start.
- Mandatory checkout fields enforced.
- Cart cleared after successful completion.
- Cancel workflow returns to cart.

### Navigation Testing
- Continue Shopping from cart.
- Checkout from cart.
- Continue from checkout information.
- Cancel from checkout information.
- Finish on overview.
- Back Home on completion.
- Browser back navigation during checkout.

## High-Risk Scenarios
- Checkout with missing required fields.
- Cart state after cancellation.
- Browser back while in checkout.
- Order completion and cart reset.

## Test Data Matrix
| Scenario | Browser | Viewport |
| --- | --- | --- |
| Functional checkout | Chrome | Desktop Chrome |
| Functional checkout | Firefox | Desktop Firefox |
| Functional checkout | Safari | Desktop Safari |
| Validation workflows | Chrome | Desktop Chrome |
| Responsive checks | Chrome | Tablet / Mobile simulation |

## Required Test Data
- Credentials: `standard_user` / `secret_sauce`
- Product: Sauce Labs Backpack, Sauce Labs Bike Light
- Invalid postal code: `abc`, `00000`
- Empty fields: ``, ``, ``

## Deliverables
- Automated tests covering positive and negative checkout flows.
- Regression coverage for business rules.
- Exploratory findings mapped to selectors and validation messages.
