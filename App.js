import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const nameRef = useRef();
  const amountRef = useRef();

  // Fetch mock API data on first load
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=3")
      .then((res) => res.json())
      .then((data) => {
        const initialExpenses = data.map((item) => ({
          id: item.id,
          name: item.title,
          amount: Math.floor(Math.random() * 100) + 10,
        }));
        setExpenses(initialExpenses);
      })
      .catch((err) => console.log("API Error:", err));
  }, []);

  // Add expense
  const addExpense = useCallback((name, amount) => {
    setExpenses((prev) => [
      ...prev,
      { id: Date.now(), name: name, amount: Number(amount) },
    ]);
  }, []);

  // Delete expense
  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }, []);

  // Total calculation
  const total = useMemo(() => {
    return expenses.reduce((sum, item) => sum + item.amount, 0);
  }, [expenses]);

  return (
    <div className="App">
      <h1>Expense Tracker</h1>
      <ExpenseForm
        addExpense={addExpense}
        nameRef={nameRef}
        amountRef={amountRef}
      />
      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
      <ExpenseSummary total={total} />
    </div>
  );
}

export default App;
