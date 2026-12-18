import { useEffect, useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseFilters from "./components/ExpenseFilters";
import ExpenseTable from "./components/ExpenseTable";
import CategoryTotals from "./components/CategoryTotals";
import BiggestExpenses from "./components/BiggestExpenses";
import Footer from "./components/Footer";

const categories = {
  1: "Food",
  2: "Transport",
  3: "Housing",
  4: "Utilities",
  5: "Shopping",
  6: "Entertainment",
  7: "Health",
  8: "Education",
  9: "Others",
};

const initialExpenses = [
  { id: 1, amount: 300, categoryId: 2, date: "2026-10-16", description: "Travel" },
  { id: 2, amount: 200, categoryId: 1, date: "2026-08-18", description: "Lunch" },
  { id: 3, amount: 2800, categoryId: 3, date: "2026-10-01", description: "Rent" },
  { id: 4, amount: 800, categoryId: 1, date: "2026-06-23", description: "Groceries" },
  { id: 5, amount: 700, categoryId: 5, date: "2026-05-09", description: "Clothing" },
];

// Concept: state (useState), side effects (useEffect), and passing data down through props
function App() {
  // Concept: useState with an initializer function — runs once on first render to load saved expenses from localStorage
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : initialExpenses;
  });

  // Concept: useEffect — saves expenses to localStorage whenever the expenses array changes
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Concept: useState for each filter input so App can compute visibleExpenses
  const [filterCategory, setFilterCategory] = useState("");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  // Concept: event handler and state update with a new array (spread)
  // Adds a new expense to the end of the expenses array in state
  function handleAdd(newExpense) {
    setExpenses([...expenses, newExpense]);
  }

  // Concept: event handler and state update with a new array (filter)
  function handleDelete(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  // Concept: derived value (NOT state) — filtered list recalculated on every render
  const visibleExpenses = expenses.filter((expense) => {
    if (filterCategory && expense.categoryId !== Number(filterCategory)) {
      return false;
    }
    if (filterFrom && expense.date < filterFrom) {
      return false;
    }
    if (filterTo && expense.date > filterTo) {
      return false;
    }
    return true;
  });

  return (
    <>
      <Header />
      <main className="container">
        <Dashboard expenses={expenses} />

        {/* Concept: callback prop passing handleAdd down to ExpenseForm */}
        <ExpenseForm onAdd={handleAdd} categories={categories} />

        {/* Concept: props passing filter values and their state setters down */}
        <ExpenseFilters
          categories={categories}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          filterFrom={filterFrom}
          setFilterFrom={setFilterFrom}
          filterTo={filterTo}
          setFilterTo={setFilterTo}
        />

        {/* Concept: pass ONLY visibleExpenses to the table; summary components keep all expenses */}
        <ExpenseTable
          expenses={visibleExpenses}
          categories={categories}
          onDelete={handleDelete}
        />
        <CategoryTotals expenses={expenses} categories={categories} />
        <BiggestExpenses expenses={expenses} />
      </main>
      <Footer />
    </>
  );
}

export default App;
