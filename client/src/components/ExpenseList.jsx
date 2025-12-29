import api from "../assets/api";

export default function ExpenseList({ expenses, onDelete }) {
  const deleteExpense = async (id) => {
    await api.delete(`/expenses/${id}`);
    onDelete();
  };

  return (
    <ul>
      {expenses.map((e) => (
        <li key={e._id}>
          {e.title} — {e.amount} ({e.type})
          <button onClick={() => deleteExpense(e._id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}
