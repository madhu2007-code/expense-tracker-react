import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Analytics({ expenses }) {
  const categories = [
    "Food",
    "Bills",
    "Travel",
    "Shopping",
    "Entertainment",
    "Education",
    "Others"
  ];

  const totals = categories.map((cat) =>
    expenses
      .filter((e) => e.category === cat)
      .reduce((s, e) => s + e.amount, 0)
  );

  const data = {
    labels: categories,
    datasets: [
      {
        data: totals,
        backgroundColor: [
          "#6366f1",
          "#22c55e",
          "#f97316",
          "#ec4899",
          "#0ea5e9",
          "#14b8a6",
          "#94a3b8"
        ]
      }
    ]
  };

  return (
    <div className="card">
      <h3>Expense Analysis</h3>

      {expenses.length === 0 ? (
        <p>No data to analyze</p>
      ) : (
        <>
          <div style={{ width: "300px", margin: "auto" }}>
            <Pie data={data} />
          </div>

          <div style={{ marginTop: "20px" }}>
            {categories.map((c, i) => (
              <p key={c}>{c} – ₹{totals[i]}</p>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Analytics;
