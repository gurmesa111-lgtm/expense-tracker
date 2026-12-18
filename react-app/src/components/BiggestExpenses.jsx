// Concept: props, and rendering lists with map and key
function BiggestExpenses({ expenses }) {
  const sortedExpenses = [...expenses];
  sortedExpenses.sort((a, b) => b.amount - a.amount);
  const topThree = sortedExpenses.slice(0, 3);

  return (
    <section>
      <h2 id="big-expense">Biggest Expenses</h2>
      <ol id="biggest-list">
        {topThree.map((expense) => (
          <li key={expense.id}>
            {expense.description}: {expense.amount.toFixed(2)}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default BiggestExpenses;
