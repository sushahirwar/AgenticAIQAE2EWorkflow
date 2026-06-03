# Requirement Traceability Matrix

| Test Case | Acceptance Criteria | Test Plan ID | Exploratory Finding |
|-----------|---------------------|--------------|---------------------|
| TC001 | AC1, AC2, AC3, AC4 | TP001 | Successful checkout flow validated
| TC002 | AC1, AC2 | TP002 | Cart contents validated after product selection
| TC003 | AC3 | TP003 | Item total, tax, and total pricing validated
| TC004 | AC5 | TP004 | First name required validation
| TC005 | AC5 | TP005 | Last name required validation
| TC006 | AC5 | TP006 | Postal code required validation
| TC007 | AC5 | TP007 | Invalid data validation and error handling
| TC008 | AC3 | TP008 | Checkout persistence and navigation state
| TC009 | AC5 | TP009 | Cancel checkout from information page
| TC010 | AC5 | TP010 | Cancel checkout from overview page
| TC011 | AC1, AC5 | TP011 | Empty cart checkout restriction
| TC012 | AC3 | TP012 | Order overview pricing validation
| TC013 | AC4 | TP013 | Order completion confirmation
| TC014 | AC4 | TP014 | Back home navigation after order completion
| TC015 | AC4, AC1 | TP015 | Cart cleared after order completion
| TC016 | AC2, AC3 | TP016 | Browser back navigation behavior
| TC017 | AC2, AC4 | TP017 | Multiple product checkout validation

## Notes
- Traceability links automated test coverage to acceptance criteria and exploratory findings.
- The matrix supports release readiness by ensuring coverage of business rules and error handling.
