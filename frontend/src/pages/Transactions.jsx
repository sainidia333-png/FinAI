import { useState, useEffect } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

function Transactions() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [transactions, setTransactions] = useState([]);
  const [saving, setSaving] = useState(false);
  const [category, setCategory] = useState("Food");

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/transactions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTransactions(res.data);
    } catch (error) {
      toast.error("Failed to fetch transactions");
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/transactions",
        {
          title,
          amount,
          type,
          category,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Transaction Added 💰");

      setTitle("");
      setAmount("");
      setSaving(false);
      fetchTransactions();
    } catch (error) {
      toast.error("Failed to add transaction");
      console.log(error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/transactions/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Transaction Deleted 💰");
      fetchTransactions();
    } catch (error) {
      toast.error("Failed to delete transaction");
      console.log(error);
    }
  };

  return (
     <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="max-w-7xl mx-auto p-8">
      <div className="mb-8">

<h1 className="text-5xl font-bold text-slate-800">
💳 Transactions
</h1>

<p className="text-slate-500 mt-2 text-lg">
Manage and track all your financial activities.
</p>

</div>

      <form
        onSubmit={addTransaction}
        className="flex flex-col gap-4 max-w-md mb-8"
      >
        <input
          className="border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          className="border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
className="border p-3 rounded-lg w-full"
value={category}
onChange={(e)=>setCategory(e.target.value)}
>

<option>Food</option>

<option>Transport</option>

<option>Shopping</option>

<option>Bills</option>

<option>Entertainment</option>

<option>Healthcare</option>

<option>Education</option>

<option>Salary</option>

<option>Investment</option>

<option>Other</option>

</select>

        <button
          className="
bg-blue-600
hover:bg-blue-700
text-white
py-3
rounded-xl
font-semibold
transition
"
          type="submit"
        >
          Add Transaction
        </button>
      </form>
        <div className="grid md:grid-cols-3 gap-6 mb-8">

    <div className="bg-white p-6 rounded-3xl shadow-lg">
      <h3 className="text-slate-500">Total Transactions</h3>
      <p className="text-4xl font-bold mt-2">
        {transactions.length}
      </p>
    </div>

    <div className="bg-white p-6 rounded-3xl shadow-lg">
      <h3 className="text-slate-500">Income Entries</h3>
      <p className="text-4xl font-bold text-green-600 mt-2">
        {transactions.filter(t => t.type === "income").length}
      </p>
    </div>

    <div className="bg-white p-6 rounded-3xl shadow-lg">
      <h3 className="text-slate-500">Expense Entries</h3>
      <p className="text-4xl font-bold text-red-600 mt-2">
        {transactions.filter(t => t.type === "expense").length}
      </p>
    </div>

  </div>

      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div
            key={transaction._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-bold">
                {transaction.title}
              </h3>

              <p>
                ₹{transaction.amount} • {transaction.type}
              </p>
            </div>

            <button
              onClick={() =>
                deleteTransaction(transaction._id)
              }
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
    </div>
  );
}

export default Transactions;