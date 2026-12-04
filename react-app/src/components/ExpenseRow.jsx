// Concept: function component and props
function ExpenseRow({ expense, categoryName }) {
  return (
    <tr>
      <td>{expense.date}</td>
      <td>{categoryName}</td>
      <td>{expense.description}</td>
      <td className="amount">{expense.amount.toFixed(2)}</td>
    </tr>
  );
}

export default ExpenseRow;
