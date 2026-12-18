import { useState } from "react";

// What this component does: renders the Add Expense form and validates new entries before passing them up.
// Concepts shown: function component, props (onAdd, categories), controlled inputs (useState + onChange), and form event handling (onSubmit).
function ExpenseForm({ onAdd, categories }) {
  // Concept: useState for controlled form inputs and validation error message
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  // Make an array of category IDs so we can render the <option> tags with map
  const categoryIds = Object.keys(categories);

  // Concept: event handler for form submission and client-side validation
  function handleSubmit(e) {
    // Stop the browser from reloading the page when the form submits
    e.preventDefault();

    // Convert text values from inputs into numbers
    const numericAmount = Number(amount);
    const numericCategoryId = Number(categoryId);

    // Check that amount is a valid positive number
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError("Amount can not be negative or zero!");
      return;
    }

    // Check that the user picked one of the valid categories
    if (!categories[numericCategoryId]) {
      setError("Please choose a category!");
      return;
    }

    // Check that a date was entered
    if (!date.trim()) {
      setError("Enter a valid date!");
      return;
    }

    // Build a new expense object; fall back to category name if description is blank
    const newExpense = {
      id: Date.now(),
      amount: numericAmount,
      categoryId: numericCategoryId,
      date: date,
      description: description.trim() || categories[numericCategoryId],
    };

    // Concept: callback prop — send the new expense object up to App
    onAdd(newExpense);

    // Reset every controlled field and clear any previous error
    setAmount("");
    setCategoryId("");
    setDate("");
    setDescription("");
    setError("");
  }

  return (
    <section>
      <h2 id="add-expense">Add Expense</h2>
      {/* noValidate lets our React handleSubmit validation run and show <p className="error"> */}
      <form id="expense-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="amount">Amount</label>
        {/* Concept: controlled input — value comes from state and onChange updates state */}
        <input
          type="number"
          step="0.01"
          id="amount"
          name="amount"
          min="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label htmlFor="category">Category</label>
        {/* Concept: controlled select — value comes from state and onChange updates state */}
        <select
          id="category"
          name="category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Please choose a category</option>
          {/* Concept: map with key to render the 9 category options */}
          {categoryIds.map((id) => (
            <option key={id} value={id}>
              {categories[id]}
            </option>
          ))}
        </select>

        <label htmlFor="date">Date</label>
        {/* Concept: controlled input for the expense date */}
        <input
          type="date"
          id="date"
          name="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label htmlFor="description">Description</label>
        {/* Concept: controlled input for an optional description */}
        <input
          type="text"
          id="description"
          name="description"
          placeholder="eg. Lunch with friends."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <p id="form-error" className="error">
          {error}
        </p>
        <button className="btn-primary" type="submit">
          Add Expense
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
