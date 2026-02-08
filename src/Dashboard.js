function Dashboard({
  income,
  setIncome,
  goal,
  setGoal,
  totalExpense,
  balance,
  savings,
  savingsWarning
}) {
  return (
    <div className="card">
      <div className="stats">
        <div className="box">
          <h4>Salary</h4>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
          />
        </div>

        <div className="box">
          <h4>Savings Goal</h4>
          <input
            type="number"
            value={goal}
            onChange={(e) => setGoal(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="stats">
        <div className="box">Total Expense ₹{totalExpense}</div>
        <div className="box">Balance ₹{balance}</div>
        <div className="box">Savings ₹{savings}</div>
      </div>

      {savingsWarning && (
        <p style={{ color: "red", marginTop: "15px" }}>
          ⚠️ Savings goal affected due to expenses
        </p>
      )}
    </div>
  );
}

export default Dashboard;
