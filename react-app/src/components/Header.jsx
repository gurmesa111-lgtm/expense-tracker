// Concept: function component and JSX
function Header() {
  return (
    <header>
      <div className="container">
        <div className="brand">
          <img src="/images/logo.png" alt="Expense Tracker logo" width="50" />
          <h1 id="expense-tracker">My Expense Tracker</h1>
        </div>
        <nav>
          <ul>
            <li>
              <a href="#dashboard">Dashboard</a>
            </li>
            <li>
              <a href="#add-expense">Add Expense</a>
            </li>
            <li>
              <a href="#expenses">Expenses</a>
            </li>
            <li>
              <a href="#spend-category">Spending by Category</a>
            </li>
          </ul>
        </nav>
        <p>
          A simple app that helps users record their expenses and track their
          spending by category.
        </p>
      </div>
    </header>
  );
}

export default Header;
