import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Budget() {
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [budget, setBudget] = useState(null);

  const fetchBudget = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/budget", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBudget(res.data);
      setMonthlyBudget(res.data.monthlyBudget);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBudget();
  }, []);

  const saveBudget = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/budget",
        {
          monthlyBudget,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Budget Saved");

      fetchBudget();
    } catch (error) {
  console.log(error.response?.data);
  console.log(error);

  alert(error.response?.data?.message || "Failed to save budget");
}
  };

  return (
     <div className="flex min-h-screen bg-slate-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="p-8">

        <h1 className="text-4xl font-bold mb-8">
          💰 Monthly Budget
        </h1>

        <form
          onSubmit={saveBudget}
          className="bg-white p-6 rounded-xl shadow max-w-lg"
        >
          <label className="block text-gray-600 mb-2">
            Monthly Budget
          </label>

          <input
            type="number"
            value={monthlyBudget}
            onChange={(e) =>
              setMonthlyBudget(e.target.value)
            }
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Enter Budget"
          />

          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            type="submit"
          >
            Save Budget
          </button>
        </form>

        {budget && (
          <div className="bg-white mt-8 p-6 rounded-xl shadow max-w-lg">

            <h2 className="text-2xl font-bold mb-4">
              Current Budget
            </h2>

            <p className="text-4xl text-green-600 font-bold">
              ₹{budget.monthlyBudget}
            </p>

          </div>
        )}

      </div>
      </div>
      
    </div>
  );
}

export default Budget;