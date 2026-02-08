import { useState } from "react";

function AddExpense({ expenses, setExpenses }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [editIndex, setEditIndex] = useState(null);

  const saveExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      title,
      amount: Number(amount),
      category,
      date: new Date().toLocaleDateString()
    };

    if (editIndex !== null) {
      const updated = [...expenses];
      updated[editIndex] = newExpense;
      setExpenses(updated);
      setEditIndex(null);
    } else {
      setExpenses([...expenses, newExpense]);
    }

    setTitle("");
    setAmount("");
  };

  const editExpense = (i) => {
    setTitle(expenses[i].title);
    setAmount(expenses[i].amount);
    setCategory(expenses[i].category);
    setEditIndex(i);
  };

  const deleteExpense = (i) => {
    setExpenses(expenses.filter((_, index) => index !== i));
  };

  return (
    <div className="card">
      <input placeholder="Expense Title" value={title}
        onChange={(e) => setTitle(e.target.value)} />

      <input type="number" placeholder="Amount ₹" value={amount}
        onChange={(e) => setAmount(e.target.value)} />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Bills</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Entertainment</option>
        <option>Education</option>
        <option>Others</option>
      </select>

      <button onClick={saveExpense}>
        {editIndex !== null ? "Update Expense" : "Add Expense"}
      </button>

      <hr />

      {expenses.length === 0 && <p>No expenses added yet</p>}

      {expenses.map((e, i) => (
        <div key={i} className="expense-row">
          <span>{e.title} – ₹{e.amount} ({e.category}) • {e.date}</span>
          <div>
            <button onClick={() => editExpense(i)}>Edit</button>
            <button onClick={() => deleteExpense(i)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AddExpense;
