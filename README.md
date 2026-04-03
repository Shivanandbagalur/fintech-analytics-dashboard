# Finance Dashboard

A modern fintech analytics dashboard for tracking income, expenses, and generating financial insights through interactive visualizations.

## 🔗 Live Demo

🔗 https://fintech-analytics-dashboard.vercel.app

## 📸 Preview

### Dashboard

**Dark Mode**
![Dashboard Dark](./screenshots/dashboard.png)

**Light Mode**
![Dashboard Light](./screenshots/dashboardWhi.png)

**Detailed View**
![Dashboard Detail](./screenshots/dashboard2.png)

---

### Transactions

**Dark Mode**
![Transactions Dark](./screenshots/transactions.png)

**Light Mode**
![Transactions Light](./screenshots/transactionWhi.png)

**Add Transaction**
![Add Transaction](./screenshots/addTransactions.png)

---

### Insights

**Dark Mode**
![Insights Dark](./screenshots/insights.png)

**Light Mode**
![Insights Light](./screenshots/insightsWhi.png)

**Detailed View**
![Insights Detail](./screenshots/insights2.png)

---

## 💡 Why this project?

This project demonstrates building a complete fintech analytics dashboard using pure JavaScript without frameworks. It focuses on clean architecture, centralized state management, and interactive data visualization similar to real-world financial applications.

## ⚡ Key Highlights

- Built entirely with **Vanilla JavaScript (no frameworks)**
- Real-world **fintech dashboard UI/UX**
- Centralized **state management with localStorage**
- **Role-Based Access Control** (Admin vs Viewer)
- Interactive charts using **Chart.js**
- Fully responsive design

## Quick Start

```bash
# Clone / download and open directly — no install needed
open index.html
```

Or use a local server for best results:

```bash
npx serve .
# then open http://localhost:3000
```

---

## Project Structure

```
finance-dashboard/
├── index.html                  # Entry point — markup, modal, script imports
├── README.md
└── src/
    ├── css/
    │   └── styles.css          # All styles — variables, layout, components
    └── js/
        ├── data.js             # Mock transactions + category color maps
        ├── state.js            # Central app state + localStorage persistence
        ├── utils.js            # Formatters, filters, computed helpers
        ├── charts.js           # Chart.js instances — build + destroy
        ├── main.js             # Routing, CRUD, theme, export, init
        └── pages/
            ├── dashboard.js    # Overview page renderer
            ├── transactions.js # Transactions page renderer
            ├── insights.js     # Insights page renderer
            └── settings.js     # Settings page renderer + data actions
```

---

## Features

### Dashboard Overview

- **4 summary cards** — Net Balance, Total Income, Total Expenses, Transaction Count
- **Line chart** — Monthly income vs expenses trend (Chart.js)
- **Doughnut chart** — Top 5 spending categories breakdown
- **Bar chart** — Side-by-side monthly income vs expenses

### Transactions

- Full table with Date, Description, Category, Type, Amount
- **Filter** by type (Income / Expense), category, and month
- **Sort** by any column (click column header to toggle asc/desc)
- **Search** via global search bar in the topbar
- Footer shows count + net total for filtered results
- **Admin only:** Add, Edit, Delete transactions via modal

### Insights

- 6 insight cards — Top Category, Savings Rate, Month-on-Month Change, Avg Monthly Spend, Income Streams, Expense Count
- Category breakdown with animated progress bars (% of income)
- Monthly net comparison table (Jan / Feb / Mar)
- Top 5 single largest expenses

### Settings

- **Role switcher** — toggle between Admin and Viewer with visual permission matrix
- **Theme switcher** — Dark / Light mode with live preview
- **Data management** — Download CSV, Reset to sample data, Clear all transactions
- **Data summary** — counts and totals at a glance

---

## Role-Based UI

Switch roles using the dropdown in the sidebar or the buttons in Settings.

| Feature                    | Admin | Viewer |
| -------------------------- | ----- | ------ |
| View dashboard & charts    | ✓     | ✓      |
| Browse transactions        | ✓     | ✓      |
| Filter, sort & search      | ✓     | ✓      |
| View insights & reports    | ✓     | ✓      |
| Add new transactions       | ✓     | ✕      |
| Edit existing transactions | ✓     | ✕      |
| Delete transactions        | ✓     | ✕      |
| Export CSV data            | ✓     | ✕      |

---

## State Management

All application state is held in a single `state` object in `state.js`:

```js
const state = {
  transactions: [], // array of transaction objects
  role: "admin", // 'admin' | 'viewer'
  page: "dashboard",
  filters: { type, cat, month },
  sort: { col, dir },
  search: "",
  editId: null, // id of transaction being edited
  darkMode: true,
};
```

State is persisted to `localStorage` under the key `finance_dashboard_v1` on every mutation. It is rehydrated on page load.

---

## Advanced Enhancements

- **Dark / Light mode** — full theme toggle, persisted to localStorage
- **Data persistence** — transactions and role survive page refresh via localStorage
- **CSV export** — one-click download with date-stamped filename
- **Animations** — modal slide-in, toast bounce, progress bar fill transitions
- **Responsive design** — adapts from mobile (320px) to wide desktop
- **Empty states** — graceful handling when filters return no results
- **Settings page** — reset to defaults, clear all data, role permissions matrix

---

## Tech Stack

| Concern     | Approach                             |
| ----------- | ------------------------------------ |
| Framework   | Vanilla JS (no React/Vue/Angular)    |
| Styling     | Plain CSS with CSS custom properties |
| Charts      | Chart.js 4.4 (via CDN)               |
| Fonts       | Google Fonts — Sora + DM Mono        |
| State       | Centralized JS object + localStorage |
| Build tools | None — open index.html directly      |

---

## Mock Data

30 pre-loaded transactions across January–March 2026 covering:

- Salary & Freelance income
- Food, Transport, Shopping, Health, Entertainment, Housing, Utilities expenses

All amounts are in Indian Rupees (₹).

---

## Evaluation Notes

- **Design:** Dark-first aesthetic with a consistent green accent, DM Mono for numbers, Sora for UI text
- **Modularity:** Each page, concern, and utility is in its own file
- **Scalability:** Adding a new page = create `src/js/pages/newpage.js`, add a case in `main.js`
- **RBAC:** Role check is centralised — `state.role === 'admin'` gates all write operations
- **Edge cases:** Empty filter results, zero-income division guard, NaN amount validation
