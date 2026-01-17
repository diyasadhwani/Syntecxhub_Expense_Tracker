import React from "react";

function ExpenseSummary({ total }) {
  return (
    <div className="expense-summary">
      <h2>Total Expenses: ${total}</h2>
    </div>
  );
}

export default ExpenseSummary;
