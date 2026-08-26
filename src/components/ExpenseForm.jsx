export default function ExpenseForm({ title, inputType, onChange, value }) {
  return (
    <p>
      <b>{title}</b>{" "}
      {inputType === "select" ? (
        <select name="category" required>
          <option value="">Select a Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
        </select>
      ) : (
        <input
          required
          type={inputType}
          onChange={(event) => {
            onChange(event.target.value);
          }}
          value={value}
        />
      )}
    </p>
  );
}
