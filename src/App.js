import { useState, useEffect, useContext } from "react";
import Dashboard from "./Dashboard";
import AddExpense from "./AddExpense";
import Analytics from "./Analytics";
import { ThemeContext } from "./ThemeContext";
import "./App.css";

function App() {
  const [tab, setTab] = useState("dashboard");

  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem("expenses")) || []
  );
  const [income, setIncome] = useState(
    Number(localStorage.getItem("income")) || 0
  );
  const [goal, setGoal] = useState(
    Number(localStorage.getItem("goal")) || 0
  );

  const { toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("income", income);
    localStorage.setItem("goal", goal);
  }, [expenses, income, goal]);

  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const balance = income - totalExpense;

  let savings =
    goal - (totalExpense > income - goal ? totalExpense - (income - goal) : 0);
  if (savings < 0) savings = 0;

  const savingsWarning = savings < goal;

  const resetAll = () => {
    if (window.confirm("Clear all data?")) {
      setExpenses([]);
      setIncome(0);
      setGoal(0);
      localStorage.clear();
    }
  };

  return (
    <div className="app">
      <div className="top-right">
        <button className="theme-toggle" onClick={toggleTheme}>🌙 / ☀️</button>
      </div>

      <h1 className="title">Expense Tracker</h1>

      <div className="menu">
        <button onClick={() => setTab("dashboard")}>Dashboard</button>
        <button onClick={() => setTab("add")}>Add Expense</button>
        <button onClick={() => setTab("analytics")}>Analytics</button>
        <button onClick={resetAll}>Reset</button>
      </div>

      <div className="content">
        {tab === "dashboard" && (
          <Dashboard
            income={income}
            setIncome={setIncome}
            goal={goal}
            setGoal={setGoal}
            totalExpense={totalExpense}
            balance={balance}
            savings={savings}
            savingsWarning={savingsWarning}
          />
        )}

        {tab === "add" && (
          <AddExpense expenses={expenses} setExpenses={setExpenses} />
        )}

        {tab === "analytics" && <Analytics expenses={expenses} />}
      </div>
    </div>
  );
}

export default App;
