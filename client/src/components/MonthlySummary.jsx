import { useEffect, useState } from "react";
import api from "../assets/api";

export default function MonthlySummary({ refreshKey }) {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
  const res = await api.get("/analytics/monthly");

  setData(res.data);

  if (res.data.length) {
    setSelected(res.data[0]);
  } else {
    setSelected({ totalIncome: 0, totalExpense: 0, balance: 0 }); // 👈 FIX
  }
};

    fetchData();
  }, [refreshKey]);

  return (
    <div>
      <h3>Monthly Summary</h3>

      <select
        onChange={(e) => setSelected(data[e.target.value])}
      >
        {data.map((m, i) => (
          <option key={i} value={i}>
            {m.month}/{m.year}
          </option>
        ))}
      </select>

      {selected && (
        <div>
          <p>Income: {selected.totalIncome}</p>
          <p>Expense: {selected.totalExpense}</p>
          <p>Balance: {selected.balance}</p>
        </div>
      )}
    </div>
  );
}
