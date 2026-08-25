import ExpenseForm from "./components/ExpenseForm";
import { useState } from "react";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenseList, setExpenseList] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState();
  const [category, setCategory] = useState("");

  function handleAddExpense() {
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
  }

  return (
    <>
      <section>
        <h1>Expense Tracker</h1>
        <ExpenseForm
          title="Description:"
          inputType="text"
          onChange={setDescription}
          value={description}
        />
        <ExpenseForm
          title="Amount:"
          inputType="number"
          onChange={setAmount}
          value={amount}
        />
        <ExpenseForm
          title="Category:"
          onChange={setCategory}
          value={category}
        />

        <button onClick={handleAddExpense}>Add Expense</button>
      </section>
      <section>
        <ExpenseList list={expenseList} />
      </section>
    </>
  );
}

export default App;
