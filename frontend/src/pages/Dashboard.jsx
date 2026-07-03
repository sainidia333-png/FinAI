import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import SummaryCard from "../components/SummaryCard";
import Header from "../components/Header";
import { toast } from "react-toastify";

import {
  FaWallet,
  FaArrowDown,
  FaPiggyBank,
  FaExchangeAlt,
} from "react-icons/fa";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    currentSavings: 0,
    transactionCount: 0,
  });

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchTransactions();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/dashboard/summary", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSummary(res.data);
    } catch (error) {
      console.log(error);
    }
  };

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
      console.log(error);
    }
  };
  const deleteTransaction = async (id) => {

try{

const token = localStorage.getItem("token");

await API.delete(

`/transactions/${id}`,

{

headers:{
Authorization:`Bearer ${token}`
}

}

);

fetchTransactions();

fetchDashboard();

toast.success("Transaction Deleted");

}catch(error){

toast.error("Delete Failed");

}

};

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="max-w-7xl mx-auto p-8">

      <Header />
      <div className="mb-8">

<h1 className="text-4xl font-bold text-slate-800">

Good Evening 👋

</h1>

<p className="text-slate-500 mt-2">

Here's your financial overview.

</p>

</div>
     

      {/* Summary Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <SummaryCard
          title="Total Income"
          value={`₹${summary.totalIncome}`}
          icon={<FaWallet />}
          color="bg-gradient-to-br from-green-400 to-green-600"
          subtitle="Your total income for the period"
        />

        <SummaryCard
          title="Total Expense"
          value={`₹${summary.totalExpense}`}
          icon={<FaArrowDown />}
          color="bg-gradient-to-br from-red-400 to-red-600"
          subtitle="Your total expenses for the period"
        />

        <SummaryCard
          title="Savings"
          value={`₹${summary.currentSavings}`}
          icon={<FaPiggyBank />}
          color="bg-gradient-to-br from-blue-400 to-indigo-600"
          subtitle="Your current savings"
        />

        <SummaryCard
          title="Transactions"
          value={summary.transactionCount}
          icon={<FaExchangeAlt />}
          color="bg-gradient-to-br from-purple-400 to-pink-500"
          subtitle="Number of transactions"
        />
        </div>

       
     <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">

  {/* Chart */}

  <div className="xl:col-span-2 bg-white rounded-3xl shadow-lg p-6">

    <h2 className="text-2xl font-bold text-slate-800 mb-6">
      📊 Income vs Expense
    </h2>

    <IncomeExpenseChart
      income={summary.totalIncome}
      expense={summary.totalExpense}
    />

  </div>

  {/* Stats Card */}

  <div className="bg-white rounded-3xl shadow-lg p-6 flex flex-col justify-between">

    <div>

      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Monthly Summary
      </h2>

      <div className="space-y-6">

        <div>
          <p className="text-gray-500">
            Income
          </p>

          <h3 className="text-3xl font-bold text-green-600">
            ₹{summary.totalIncome}
          </h3>
        </div>

        <div>
          <p className="text-gray-500">
            Expense
          </p>

          <h3 className="text-3xl font-bold text-red-600">
            ₹{summary.totalExpense}
          </h3>
        </div>

        <div>
          <p className="text-gray-500">
            Savings
          </p>

          <h3 className="text-3xl font-bold text-blue-600">
            ₹{summary.currentSavings}
          </h3>
        </div>

      </div>

    </div>

    <div className="mt-8">

      <p className="text-gray-500 mb-2">
        Savings Rate
      </p>

      <div className="w-full bg-gray-200 rounded-full h-3">

        <div
          className="bg-green-500 h-3 rounded-full"
          style={{
            width:
              summary.totalIncome === 0
                ? "0%"
                : `${Math.round(
                    (summary.currentSavings /
                      summary.totalIncome) *
                      100
                  )}%`,
          }}
        ></div>

      </div>

      <p className="mt-3 font-bold text-green-600">
        {summary.totalIncome === 0
          ? 0
          : Math.round(
              (summary.currentSavings /
                summary.totalIncome) *
                100
            )}
        %
      </p>

    </div>

  </div>

</div>

      

      {/* Recent Transactions */}

      <div className="bg-white rounded-2xl
 shadow p-6">

        <div className="flex justify-between items-center mb-6">

  <div>

    <h2 className="text-3xl font-bold text-slate-800">
      Recent Transactions
    </h2>

    <p className="text-gray-500 mt-1">
      Your latest financial activity
    </p>

  </div>

  <button
    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl transition"
  >
    View All
  </button>

</div>

        <table className="w-full border-separate border-spacing-y-3">

          <thead>

            <tr className="text-gray-500 text-sm">

              <th className="text-left px-5 pb-3">Title</th>

              <th className="text-left px-5 pb-3">Type</th>

              <th className="text-left px-5 pb-3">Amount</th>
              <th className="text-left px-5 pb-3">
Date
</th>
<th className="text-left px-5 pb-3">
Actions
</th>

            </tr>

          </thead>

          <tbody>

            {transactions.map((item) => (

              <tr
  key={item._id}
  className="bg-gray-50 hover:bg-blue-50 transition rounded-2xl shadow-sm"
>

  
  

  <td
    className={`px-5 py-4 font-bold ${
      item.type === "income"
        ? "text-green-600"
        : "text-red-600"
    }`}
  >
    ₹{item.amount}
  </td>

  <td className="px-5 py-4 text-gray-500">
    <button
className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
>

Delete

</button>
    {new Date(item.createdAt).toLocaleDateString()}
  </td>

</tr>

            ))}

          </tbody>

        </table>

      </div>

      </div>
      </div>

    </div>
    
  );
}

export default Dashboard;