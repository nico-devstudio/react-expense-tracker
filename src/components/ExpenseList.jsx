export default function ExpenseList({ list, onDelete }) {
  return (
    <ul>
      {list.map((expense) => (
        <li key={expense.id}>
          {expense.description} {expense.category} ${expense.amount}
          <button onClick={() => onDelete(expense.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
