// Concept: function component and props
function Dashboard({ expenses }) {
  let totalSpending = 0;
  for (const expense of expenses) {
    totalSpending += expense.amount;
  }

  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const yearMonth = `${year}-${month}`;
  const monthName = now.toLocaleString("en-US", { month: "long" });
  const monthLabel = `${monthName} ${year} spending`;

  let monthSpending = 0;
  for (const expense of expenses) {
    if (expense.date.startsWith(yearMonth)) {
      monthSpending += expense.amount;
    }
  }

  const expenseCount = expenses.length;

  return (
    <section>
      <h2 id="dashboard">Dashboard</h2>
      <div className="cards">
        <div className="card">
          <p className="card-label">Total spending</p>
          <p className="card-value" id="total-spending">
            {totalSpending.toFixed(2)}
          </p>
        </div>
        <div className="card">
          <p className="card-label" id="month-label">
            {monthLabel}
          </p>
          <p className="card-value" id="month-spending">
            {monthSpending.toFixed(2)}
          </p>
        </div>
        <div className="card">
          <p className="card-label">Expenses recorded</p>
          <p className="card-value" id="expense-count">
            {expenseCount}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
