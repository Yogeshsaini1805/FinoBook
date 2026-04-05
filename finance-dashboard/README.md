# FinTrack — Personal Finance Dashboard

A clean, interactive personal finance dashboard built with React + TypeScript. Designed with a professional fintech dark aesthetic — no generic colorful dashboards here.

## Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite + TypeScript |
| Styling | Tailwind CSS v3 + custom fintech design tokens |
| UI Components | Material-UI v6 (buttons, modals, inputs, icons) |
| Tables | MUI DataGrid |
| Charts | Recharts (Area, Bar, Line, Pie) |
| State | Zustand + localStorage persistence |
| Forms | React Hook Form |
| Date Utilities | date-fns |

## Getting Started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Pages

### Dashboard
- **4 Summary Cards** — Total Balance, Monthly Income, Monthly Expenses, Savings Rate — each with delta vs last month
- **Balance Trend** — Area chart with dual-tone income/expense lines across 4 months
- **Spending Breakdown** — Interactive donut chart with hover-to-expand active segment
- **Financial Health Score** — Computed score (0–100) based on savings rate, income stability, positive month streak
- **Recent Activity** — Latest 7 transactions

### Transactions
- **MUI DataGrid** with sort, filter, paginate
- **Filter bar** — search, category multi-select, type toggle, date range
- **CSV Export** — exports the currently filtered dataset
- **Admin**: Add / Edit / Delete transactions via modal
- **Viewer**: Read-only, all edit controls hidden

### Insights
- **4 KPI Tiles** — Top expense category, best savings month, avg expenses, income delta
- **Monthly Comparison Bar Chart** — grouped income / expenses / net per month
- **Top Categories** — horizontal bar chart sorted by total spend
- **Savings Rate Trend** — line chart with 20% reference line
- **Daily Spending Heatmap** — calendar-style heat intensity grid, switchable by month

### Budget
- Per-category monthly budget limits with live progress bars
- Over-budget visual warnings (colour shifts red at 100%)
- Inline edit — click any row to update the limit
- Summary strip: total budgeted, total spent, over-budget count

## Role-Based UI

Switch roles from the **header dropdown**:

| Feature | Admin | Viewer |
|---|---|---|
| Add transaction | Yes | Hidden |
| Edit / Delete | Yes | Hidden |
| Export CSV | Yes | Yes |
| View all data | Yes | Yes |

Role is persisted in localStorage between sessions.

## Mock Data

- **4 months** of data: January 1 – April 5 2026
- **Every day** has 1–3 variable transactions (food, transport, shopping, etc.)
- Monthly fixed transactions: salary (₹88,000–90,000), rent, SIPs, subscriptions, freelance income
- ~300+ total transactions across 18 categories
- All amounts in **INR**

## Design Decisions

- **Dark-first fintech palette** — deep navy backgrounds, steel-blue borders, green/red for financial signals
- **No generic dashboard vibes** — muted, professional, data-forward
- Tailwind handles layout/spacing; MUI handles interactive components — no style conflicts
- All state is co-located in Zustand stores; components only subscribe to what they need
- Filters live in their own store so the table re-renders independently of the modal

## Project Structure

```
src/
├── components/
│   ├── layout/        # Sidebar, Header, Layout wrapper
│   ├── dashboard/     # SummaryCard, BalanceTrend, SpendingPie, HealthScore, Recent
│   ├── transactions/  # DataGrid table, filters bar, add/edit modal, delete confirm
│   ├── insights/      # MonthlyBar, TopCategories, SavingsRate, Heatmap, InsightCards
│   └── common/        # CategoryBadge, EmptyState, StatDelta, RoleSwitcher
├── pages/             # Dashboard, Transactions, Insights, Budget
├── store/             # transactionStore, filterStore, roleStore, budgetStore
├── data/              # mockData.ts (all 4 months)
├── types/             # Transaction, Category, Budget, Filters interfaces
├── theme/             # MUI dark fintech theme
└── utils/             # formatters, aggregation helpers
```
