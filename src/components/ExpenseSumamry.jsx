export default function ExpenseSummary({ list }) {
  const totalAmount = list.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div>
      <p>Total: ${totalAmount.toFixed(2)}</p>
      <p>Expenses: {list.length}</p>
    </div>
  );
}
