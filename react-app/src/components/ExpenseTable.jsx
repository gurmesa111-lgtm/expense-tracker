import ExpenseRow from "./ExpenseRow";

// Concept: map and key, passing props, and forwarding a callback prop
function ExpenseTable({ expenses, categories, onDelete }) {
  return (
    <section>
      <h2 id="expenses">Expenses</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th className="amount">Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="expense-body">
            {expenses.map((expense) => (
              /* Concept: callback prop forwarded to each ExpenseRow */
              <ExpenseRow
                key={expense.id}
                expense={expense}
                categoryName={categories[expense.categoryId]}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ExpenseTable;
