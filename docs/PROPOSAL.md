# Brew Box — Web Scripting II Final Project Proposal

## 1. Application name and description
**Brew Box Management System** is a responsive web application prototype for managing the operational records of a premium monthly coffee subscription concept. Brew Box offers one featured, freshly roasted coffee with an emphasis on thoughtful sourcing. Keeping one featured option makes the monthly subscription simple to understand.

## 2. Intended audience
The primary audience for the business concept is adults ages 18–45 who drink coffee regularly, value convenience, and are interested in quality coffee delivered to their home. The management application is intended for the Brew Box administrator.

## 3. Problem or need
A small subscription business needs a clear way to organize customer records, monthly subscriptions, orders, and supplies. Separate notes or spreadsheets can make it harder to see upcoming work and inventory levels. Brew Box brings these records into one dashboard.

## 4. Major features
1. Customer records: create, search, update status, delete, and export customer data.
2. Subscription tracking: associate a customer with a monthly plan, next delivery date, and status.
3. Order management: record orders, track fulfillment status, and review order value.
4. Inventory tracking: monitor quantities, adjust stock, and flag items at or below their reorder threshold.
5. Dashboard: summarize customers, active subscriptions, open orders, inventory alerts, and recorded order value.

## 5. Proposed technology stack
- React and JavaScript for reusable interface components and application behavior.
- Vite for development and production builds.
- CSS for responsive visual design.
- Browser localStorage for persistent prototype data.
- Vitest for automated tests.
- GitHub for source control and Netlify for deployment.

## 6. Data storage and application state
The prototype uses React state for live interface updates and localStorage for persistence across browser refreshes on the same device. Sample customer, subscription, order, and inventory records are included. The application is a single-user class demonstration and does not store real customer or payment information.

## 7. Initial development goals and potential challenges
The initial goals are to create the dashboard, implement complete record workflows, support search and CSV export, make the layout responsive, and test important calculations. Potential challenges include preserving relationships between customer and subscription/order records, handling empty or invalid input, and explaining the limitations of localStorage compared with a hosted multi-user database.

## Scope and limitations
This deliverable is a functional prototype. It is not a production e-commerce system: it has no payment processing, shared server database, or account authentication. A real launch would require secure server-side storage, authentication/authorization, privacy and retention policies, backup procedures, and a payment provider.
