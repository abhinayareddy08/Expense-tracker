# Expense Tracker

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-latest-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

A personal finance management web app for tracking income and expenses — with a dashboard, transaction management, and spending analytics. No backend required; all data is stored in your browser.

---

## Features

- **Dashboard** — balance, total income, total expenses, savings rate, and monthly summary at a glance
- **Transaction Management** — add, edit, and delete income/expense transactions with categories and date picker
- **Filtering & Sorting** — filter by type or category, search by description, sort by date/amount/name
- **Analytics** — line chart (income vs expenses trend), pie chart (spending by category), bar chart (top 5 categories)
- **Persistent Storage** — data saved to `localStorage`, survives page refreshes with no login required

---

## Tech Stack

| Category        | Technology                        |
|-----------------|-----------------------------------|
| Framework       | React 19 + TypeScript 5.9         |
| Build Tool      | Vite                              |
| Routing         | React Router 7                    |
| Styling         | Tailwind CSS 4                    |
| UI Components   | Radix UI (via Shadcn pattern)     |
| Charts          | Recharts 3                        |
| Icons           | Lucide React                      |
| Date Utilities  | date-fns + React Day Picker       |
| Storage         | Browser `localStorage`            |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/your-username/Expense-tracker.git
cd Expense-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Folder Structure

```
src/
├── pages/          # Dashboard, Transactions, Analytics pages
├── components/     # Reusable UI components + Shadcn ui/ primitives
├── hooks/          # useLocalStorage custom hook
├── types/          # TypeScript interfaces and category constants
└── lib/            # Utility functions
```
