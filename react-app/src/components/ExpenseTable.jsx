import ExpenseRow from "./ExpenseRow";

// Concept: map and key, and passing props
function ExpenseTable({ expenses, categories }) {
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
            </tr>
          </thead>
          <tbody id="expense-body">
            {expenses.map((expense) => (
              <ExpenseRow
                key={expense.id}
                expense={expense}
                categoryName={categories[expense.categoryId]}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ExpenseTable;
