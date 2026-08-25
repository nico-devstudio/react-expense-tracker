export default function ExpenseForm({ title, inputType, onChange, value }) {
  return (
    <p>
      <b>{title}</b>{" "}
      {inputType === "select" ? (
        <select name="category">
          <option>Food</option>
          <option>Transport</option>
          <option>Entertainment</option>
        </select>
      ) : (
        <input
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
