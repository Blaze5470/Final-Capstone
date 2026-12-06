# Brew Box Management System

A responsive React/Vite management dashboard for the Brew Box monthly coffee subscription concept. This is a class-project prototype with sample records, not a live store.

## Business concept

Brew Box is a premium monthly coffee subscription featuring one selected, freshly roasted coffee with an emphasis on thoughtful sourcing. The single-option model keeps the customer choice simple.

The earlier Brew Box class survey recorded interest from 42 of 60 respondents (70%); 18 of 60 (30%) preferred more coffee choices.

## Features

- Dashboard summary for customers, active subscriptions, open orders, inventory alerts, and recorded order value.
- Customer directory with create, search, status updates, delete, and CSV export.
- Monthly subscription tracking with customer association and next delivery date.
- Order management with status workflow and order value summary.
- Inventory tracking with quantity adjustments and low-stock alerts.
- Persistent browser storage using localStorage.
- Responsive layout, accessible labels, keyboard focus styles, empty states, and confirmation before deleting records.

## Technology stack

- React 18
- Vite 6
- JavaScript (ES modules)
- CSS
- Browser localStorage
- Vitest and Testing Library for automated tests
- Lucide React icons

## Requirements

Install a current Node.js LTS release. npm is included with Node.js.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Run tests and production build

```bash
npm test
npm run build
npm run preview
```

## Data and configuration

The prototype stores records in the browser's localStorage under `brew-box-data`. It saves changes automatically on the device and browser where the app is used.

No API keys, passwords, payment information, or server credentials are required. No real payments or customer orders are processed. The starter records are fictional examples.

**Important limitation:** localStorage is not a shared database. Data is not synchronized between devices or users and may be cleared by the browser. A production service would need a secured backend/database, user authentication, authorization, backups, privacy controls, and a trusted payment provider before accepting real customer information or payments.

## Deployment

### Netlify (manual deploy)

1. Run `npm install` and `npm run build`.
2. Confirm that the `dist` folder is created.
3. Sign in to Netlify and choose the option to add a site by deploying a folder.
4. Upload the `dist` folder.
5. Open the generated site URL and test the main workflows.

### GitHub repository

1. Create a new GitHub repository named `brew-box-management`.
2. Upload the project files (do not upload `node_modules` or `.env` files).
3. Commit and push the source.
4. Keep the README with the repository.

## Suggested demonstration workflow

1. Add a new customer.
2. Create a subscription for that customer.
3. Create an order and change its status from Pending to Processing or Shipped.
4. Adjust an inventory count and observe the low-stock indicator.
5. Refresh the browser to demonstrate persistence.
6. Export a CSV from a management section.

## Project documentation

See `docs/` for the proposal, wireframes, style guide, UX rationale, test plan, testing summary template, and presentation outline.
