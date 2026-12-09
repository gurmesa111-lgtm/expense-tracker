import { useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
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

// Concept: state (useState) and passing data down through props
function App() {
  const [expenses, setExpenses] = useState(initialExpenses);

  // Concept: event handler and state update with a new array
  // temporary demo, replaced by the form later
  function handleAddSample() {
    const newExpense = {
      id: Date.now(),
      amount: 150,
      categoryId: 1,
      date: "2026-12-04",
      description: "Sample coffee",
    };
    setExpenses([...expenses, newExpense]);
  }

  // Concept: event handler and state update with a new array (filter)
  function handleDelete(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  return (
    <>
      <Header />
      <main className="container">
        <Dashboard expenses={expenses} />

        {/* temporary demo, replaced by the form later */}
        <section id="add-expense">
          {/* Concept: event handler passed to onClick */}
          <button
            className="btn-primary"
            type="button"
            onClick={handleAddSample}
          >
            Add sample expense
          </button>
        </section>

        {/* Concept: callback prop passing handleDelete down to ExpenseTable */}
        <ExpenseTable
          expenses={expenses}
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
