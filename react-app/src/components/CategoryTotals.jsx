// Concept: props, and rendering lists with map and key
function CategoryTotals({ expenses, categories }) {
  const totals = {};

  for (const expense of expenses) {
    const categoryName = categories[expense.categoryId];
    totals[categoryName] = (totals[categoryName] || 0) + expense.amount;
  }

  const categoryNames = Object.keys(totals);

  return (
    <section>
      <h2 id="spend-category">Spending by Category</h2>
      <ul id="category-list">
        {categoryNames.map((categoryName) => (
          <li key={categoryName}>
            {categoryName}: {totals[categoryName].toFixed(2)}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CategoryTotals;
