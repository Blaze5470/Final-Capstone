# Brew Box — Test Plan

## Three primary workflows

### Workflow 1: Add and find a customer
1. Open Customers.
2. Add a customer with a valid name and email.
3. Search by part of the name or email.
4. Confirm the new record appears and the result count updates.

Expected result: the customer is added, searchable, and saved after a page refresh.

### Workflow 2: Create and process an order
1. Open Orders and add an order for an existing customer.
2. Set a valid date and amount.
3. Change status from Pending to Processing and then Shipped.
4. Return to Overview.

Expected result: the order is listed, its status changes, and the open-order count updates.

### Workflow 3: Monitor inventory
1. Open Inventory.
2. Increase or decrease a quantity.
3. Reduce a quantity to its reorder threshold or below.
4. Return to Overview.

Expected result: the low-stock label and dashboard alert count update.

## Additional checks
- Test blank and malformed form input.
- Test keyboard tab order, focus visibility, and dialog controls.
- Test at desktop and mobile widths.
- Verify search empty states and CSV export.
- Refresh the browser to confirm localStorage persistence.
- Check browser console for runtime errors.
- Run `npm test` and `npm run build`.
- Run a browser accessibility/performance audit and record actual results.

## Automated tests included
Two unit tests cover case-insensitive search and dashboard summary calculations. Run them with `npm test`.

## Usability test
Ask one other person to complete Workflow 1 without coaching. Record the date, device/viewport, where they hesitated, what they said, and the change made. Do not claim this test is complete until it has actually been performed.
