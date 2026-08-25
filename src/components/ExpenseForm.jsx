export default function ExpenseForm({ title, inputType, onChange, value }) {
  return (
    <p>
      <b>{title}</b>{" "}
      <input
        type={inputType}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        value={value}
      />
    </p>
  );
}
