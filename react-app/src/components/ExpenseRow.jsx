// Concept: function component, props, event handler, and callback prop
function ExpenseRow({ expense, categoryName, onDelete }) {
  return (
    <tr>
      <td>{expense.date}</td>
      <td>{categoryName}</td>
      <td>{expense.description}</td>
      <td className="amount">{expense.amount.toFixed(2)}</td>
      {/* Concept: event handler calling callback prop with row id */}
      <td>
        <button
          className="btn-delete"
          type="button"
          onClick={() => onDelete(expense.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ExpenseRow;
