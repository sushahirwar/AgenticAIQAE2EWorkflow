I want to execute a complete end-to-end QA workflow using natural language and MCP servers.

Project: SCRUM-101 - E-Commerce Checkout Process

Application URL:
https://www.saucedemo.com

Credentials:
Username: standard_user
Password: secret_sauce

==================================================================
STEP 1 - READ AND ANALYZE USER STORY
==================================================================

Read the user story from:

user-stories/SCRUM-101-ecommerceCheckout.md

Analyze and provide:

1. Business Objective
2. Functional Scope
3. Acceptance Criteria Breakdown
4. Business Rules
5. User Journey
6. Risks and Assumptions
7. Testable Requirements
8. Areas requiring validation

Generate:

docs/user-story-analysis.md

Expected Output:

- User story summary
- Acceptance criteria mapping
- Functional areas
- Risks identified
- Test scope

==================================================================
STEP 2 - CREATE TEST PLAN
==================================================================

Use Playwright Test Planner MCP Agent.

Generate a comprehensive test plan covering:

Functional Testing:
- Login
- Product Selection
- Cart Review
- Checkout Information
- Checkout Overview
- Order Completion

Validation Testing:
- Mandatory fields
- Empty fields
- Invalid characters
- Invalid ZIP code
- Error messages

Business Rule Validation:
- Login required
- Cart cannot be empty
- Mandatory checkout fields
- Cart cleared after order completion
- Checkout cancellation

Navigation Testing:
- Continue Shopping
- Checkout
- Continue
- Cancel
- Finish
- Back Home
- Browser Back

Cross Browser:
- Chrome
- Firefox
- Safari

Responsive Testing:
- Desktop
- Tablet
- Mobile

Generate:

specs/saucedemo-checkout-test-plan.md

Expected Output:

- Test scenarios
- Positive scenarios
- Negative scenarios
- Edge cases
- Risk-based scenarios
- Test data matrix
- Requirement coverage

==================================================================
STEP 3 - EXPLORATORY TESTING
==================================================================

Use Browser MCP Server.

Execute exploratory testing against:

https://www.saucedemo.com

Perform:

1. Login
2. Product selection
3. Cart validation
4. Checkout information entry
5. Checkout overview
6. Order completion
7. Cancel workflow
8. Browser navigation
9. Responsive validation

Capture:

- Screenshots
- Console logs
- Network failures
- Validation messages
- UI inconsistencies
- Accessibility issues
- Defects discovered
- Actual selectors used
- Application behavior observations

Generate:

reports/exploratory-testing-report.md

Expected Output:

- Findings
- Defects
- Screenshots
- Actual validation messages
- Stable selectors
- User journey observations

==================================================================
STEP 4 - GENERATE AUTOMATION FRAMEWORK AND TESTS
==================================================================

Use Playwright Test Generator MCP Agent.

IMPORTANT:

Use ALL outputs from previous steps.

Mandatory Inputs:

1. User Story
   user-stories/SCRUM-101-ecommerceCheckout.md

2. Test Plan
   specs/saucedemo-checkout-test-plan.md

3. Exploratory Testing Results
   reports/exploratory-testing-report.md

4. Screenshots and Evidence

5. Defects discovered during exploratory testing

6. Selectors identified during exploratory testing

Before generating scripts:

- Read the complete Test Plan
- Read the Exploratory Testing Report
- Use actual selectors discovered
- Reuse actual validation messages observed
- Convert exploratory findings into automated tests
- Convert defects into regression tests
- Cover all Acceptance Criteria
- Cover all Business Rules
- Cover all high-risk scenarios

Framework Requirements:

Language:
TypeScript

Framework:
Playwright Test

Architecture:
Page Object Model

Create:

pages/
├── LoginPage.ts
├── InventoryPage.ts
├── CartPage.ts
├── CheckoutInfoPage.ts
├── CheckoutOverviewPage.ts
└── CheckoutCompletePage.ts

utils/
├── TestData.ts
├── Constants.ts
├── ScreenshotUtil.ts
└── ReportUtil.ts

fixtures/
├── baseFixture.ts

tests/
└── checkout/

Generate:

TC001 Successful Checkout

TC002 Verify Cart Details

TC003 Verify Price Calculation

TC004 Empty First Name Validation

TC005 Empty Last Name Validation

TC006 Empty Postal Code Validation

TC007 Invalid Data Validation

TC008 Checkout Information Persistence

TC009 Cancel Checkout From Information Page

TC010 Cancel Checkout From Overview Page

TC011 Empty Cart Checkout Restriction

TC012 Verify Order Overview

TC013 Verify Order Completion

TC014 Verify Back Home Navigation

TC015 Verify Cart Cleared After Order Completion

TC016 Browser Back Navigation

TC017 Multiple Product Checkout

TC018 Mobile Checkout Flow

TC019 Cross Browser Checkout

TC020 Defect Regression Tests

Additional Requirements:

- Use stable locators
- Use Playwright best practices
- Add comments
- Capture screenshots on failure
- Generate traces
- Generate videos
- Generate HTML reports
- Add retry-safe assertions

Generate Requirement Traceability Matrix:

| Test Case | Acceptance Criteria | Test Plan ID | Exploratory Finding |
|------------|--------------------|---------------|--------------------|

Generate:

docs/requirement-traceability-matrix.md

Expected Output:

- Page Objects
- Automation Framework
- Test Scripts
- Utilities
- Fixtures
- Test Data
- Traceability Matrix

==================================================================
STEP 5 - EXECUTE AND SELF-HEAL TESTS
==================================================================

Use Playwright Test Healer MCP Agent.

Execute:

npx playwright test

For failures:

1. Analyze root cause
2. Identify locator issues
3. Identify synchronization issues
4. Heal flaky tests
5. Update selectors
6. Improve waits
7. Re-run tests

Continue until:

- All tests pass
OR
- Remaining failures are confirmed defects

Generate:

reports/test-healing-report.md

Expected Output:

- Execution Summary
- Healed Tests
- Root Cause Analysis
- Defect Classification

==================================================================
STEP 6 - GENERATE QA REPORT
==================================================================

Generate a complete QA Test Execution Report.

Include:

1. Execution Summary
   - Total Tests
   - Passed
   - Failed
   - Skipped
   - Pass Percentage

2. Acceptance Criteria Coverage

AC1 Cart Review

AC2 Checkout Information Entry

AC3 Order Overview

AC4 Order Completion

AC5 Error Handling

3. Defect Summary

- Defect ID
- Description
- Severity
- Priority
- Status
- Screenshot

4. Browser Coverage

- Chrome
- Firefox
- Safari

5. Responsive Coverage

- Desktop
- Tablet
- Mobile

6. Traceability Summary

7. Risks

8. Recommendations

9. Release Readiness

Generate:

reports/SCRUM-101-Test-Execution-Report.md

Expected Output:

- PASS/FAIL Summary
- Requirement Coverage
- Defect Summary
- Screenshots
- Evidence
- Release Recommendation

==================================================================
STEP 7 - COMMIT TO GITHUB
==================================================================

Use GitHub MCP Server.

Repository:

https://github.com/sushahirwar/AgenticAIQAE2EWorkflow

Perform:

1. Initialize repository if needed

2. Stage all files

3. Commit changes

Commit Message:

feat(test-automation): complete SCRUM-101 checkout workflow

- Added user story analysis
- Added comprehensive test plan
- Added exploratory testing report
- Added Playwright framework
- Added page object model
- Added automated checkout tests
- Added defect regression tests
- Added healing report
- Added traceability matrix
- Added execution report
- Added screenshots and evidence

Resolves SCRUM-101

4. Push changes

5. Generate repository summary

Expected Output:

- Commit hash
- Push confirmation
- Changed files summary

==================================================================
FINAL DELIVERABLES
==================================================================

Deliver:

1. User Story Analysis
2. Test Plan
3. Exploratory Testing Report
4. Defect Log
5. Page Object Model Framework
6. Playwright Automation Tests
7. Defect Regression Suite
8. Requirement Traceability Matrix
9. Test Execution Results
10. Test Healing Report
11. Browser Coverage Report
12. Responsive Testing Report
13. QA Summary Report
14. Screenshots and Evidence
15. Git Commit Information
16. Release Recommendation

Workflow Completion Criteria:

✓ User story analyzed
✓ Test plan created
✓ Exploratory testing completed
✓ Findings documented
✓ Automation generated using Test Plan + Exploratory Results
✓ Regression tests created from defects
✓ Tests executed
✓ Self-healing completed
✓ Coverage validated
✓ Reports generated
✓ Evidence attached
✓ Code committed
✓ Release recommendation provided