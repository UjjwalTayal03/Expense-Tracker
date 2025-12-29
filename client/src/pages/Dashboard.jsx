import { useEffect, useState } from "react";
import api from "../assets/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import MonthlySummary from "../components/MonthlySummary";
import React from "react";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [refresh, setRefresh] = useState(0);

  const triggerRefresh = () => setRefresh((r) => r + 1);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data.expenses);
    } catch (err) {
      console.error("Failed to fetch expenses:", err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 flex flex-col items-center p-10">
      <h2 className="text-4xl font-bold text-gray-900 mb-10 drop-shadow-md">
        Expense Tracker
      </h2>

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8 flex flex-col gap-8">
        {/* Expense Form */}
        <div className="bg-indigo-50 rounded-xl p-6 shadow-inner">
          <ExpenseForm onAdd={() => { fetchExpenses(); triggerRefresh(); }} />
        </div>

        {/* Monthly Summary */}
        <div className="bg-pink-50 rounded-xl p-6 shadow-inner">
          <MonthlySummary refreshKey={refresh} />
        </div>

        {/* Expense List */}
        <div className="bg-green-50 rounded-xl p-6 shadow-inner">
          <ExpenseList expenses={expenses} onDelete={() => { fetchExpenses(); triggerRefresh(); }} />
        </div>
      </div>
    </div>
  );
}
