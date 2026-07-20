# Svelte Fleet Test

A SvelteKit demo and test application that models a small e-commerce administration panel.

## Features

- Analytics dashboard with revenue, product, category, and order-status charts
- Searchable, paginated product catalog
- Mock products, customers, orders, and analytics data stored locally as JSON
- Read-only API endpoints for products, customers, and orders
- Reusable UI, form, data-table, chart, and layout components
- Theme, modal, and toast stores
- The standard SvelteKit Sverdle game and starter pages
- Vitest test coverage for utilities, stores, components, and the game

The application has no database or authentication layer. It uses local mock data with simulated API latency, making it useful for experimenting with Svelte/SvelteKit UI patterns and automated tests.

## Tech stack

- SvelteKit and Vite
- Tailwind CSS
- Chart.js
- Vitest and Testing Library
- Zod and date-fns

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run check    # type and Svelte checks
npm test         # run the test suite
npm run build    # create a production build
npm run preview  # preview the production build
```
