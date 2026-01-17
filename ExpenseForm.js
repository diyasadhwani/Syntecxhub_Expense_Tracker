import React, { useState } from "react";

function ExpenseForm({ addExpense, nameRef, amountRef }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !amount) return alert("Please fill both fields!");
    addExpense(name, amount);
    setName("");
    setAmount("");
    nameRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <input
        type="text"
        placeholder="Expense Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        ref={nameRef}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        ref={amountRef}
      />
      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
