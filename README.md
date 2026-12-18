# Expense Tracker

A personal expense tracking project built with Python, HTML, CSS, JavaScript, and React.

## About

This project aims to help users record expenses and understand their spending. This repository now contains two versions of the web application—the original plain HTML/CSS/JavaScript version and a React + Vite rebuild—alongside an earlier Python command-line tracker.

The websites and the Python program are not yet connected.

## Current Features

### Website (Plain JS & React)
- Dashboard cards (total spending, current month's spending, and expense count)
- Add Expense form with validation
- Expenses table with Delete buttons
- Category and date-range filters with a Clear filters button
- Spending by category
- Top 3 biggest expenses
- Dark theme with purple accents
- Expenses saved in the browser with `localStorage`

### Python
- Add and manage expenses
- View recorded expenses
- Calculate total spending
- View spending by category
- Search and filter expenses
- Store expense data locally in JSON format

## Project Structure

```text
expense_tracker/
├── index.html                  # Plain HTML/CSS/JS version
├── README.md
├── css/
│   └── style.css               # Shared dark theme styling
├── js/
│   └── app.js                  # Plain JavaScript tracker logic
├── images/
│   └── logo.png                # App logo
├── python/
│   └── main.py                 # Python command-line tracker
└── react-app/                  # React + Vite version
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── style.css
        ├── assets/
        └── components/
            ├── BiggestExpenses.jsx
            ├── CategoryTotals.jsx
            ├── Dashboard.jsx
            ├── ExpenseFilters.jsx
            ├── ExpenseForm.jsx
            ├── ExpenseRow.jsx
            ├── ExpenseTable.jsx
            ├── Footer.jsx
            └── Header.jsx
```

## How to Run

### Plain Version
Open `index.html` in a browser (or use the VS Code Live Server extension). No install needed.

### React Version
Requires Node.js. From the repository root:
```bash
cd react-app
npm install   # first time only
npm run dev
```
Then open the local address it prints in the terminal (usually `http://localhost:5173/`).

### Python CLI
From the repository root, run:
```bash
python python/main.py
```

## Technologies

- HTML
- CSS
- JavaScript
- React with Vite
- Python
- `localStorage`
- JSON
- Git and GitHub

## Project Status and Next Steps

Both web versions work with browser-side data (`localStorage`). The planned next step is building a Django backend with a database and connecting the frontend to it (planned, not implemented yet).
