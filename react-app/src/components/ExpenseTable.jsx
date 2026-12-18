import ExpenseRow from "./ExpenseRow";

// What this component does: displays the table of visible expenses, or a message when none match.
// Concepts shown: function component, props, conditional rendering, map with key, and forwarding callback prop.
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
          {/* Concept: conditional rendering — show a message if no expenses match, otherwise render rows */}
          {expenses.length === 0 ? (
            <tbody id="expense-body">
              <tr>
                <td colSpan={5}>No expenses found.</td>
              </tr>
            </tbody>
          ) : (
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
          )}
        </table>
      </div>
    </section>
  );
}

export default ExpenseTable;
