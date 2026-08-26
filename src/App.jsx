import ExpenseForm from "./components/ExpenseForm";
import { useState } from "react";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSumamry";

function App() {
  const [expenseList, setExpenseList] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  function handleAddExpense(event) {
    event.preventDefault();

    setExpenseList((prevExpense) => {
      const newList = [
        ...prevExpense,
        {
          id: Date.now(),
          description: description,
          amount: +amount,
          category: category,
        },
      ];

      return newList;
    });

    setDescription("");
    setAmount("");
    setCategory("");
  }

  function handleDeleteExpense(id) {
    setExpenseList((prevExpense) =>
      prevExpense.filter((list) => list.id !== id),
    );
  }

  return (
    <>
      <section>
        <h1>Expense Tracker</h1>
        <form onSubmit={handleAddExpense}>
          <ExpenseForm
            title="Description:"
            inputType="text"
            onChange={setDescription}
            value={description}
            required
          />
          <ExpenseForm
            title="Amount:"
            inputType="number"
            onChange={setAmount}
            value={amount}
            required
          />
          <ExpenseForm
            title="Category:"
            onChange={setCategory}
            value={category}
            inputType="select"
          />

          <button type="submit">Add Expense</button>
        </form>
      </section>
      <section>
        <ExpenseList list={expenseList} onDelete={handleDeleteExpense} />
        <ExpenseSummary list={expenseList} />
      </section>
    </>
  );
}

export default App;
