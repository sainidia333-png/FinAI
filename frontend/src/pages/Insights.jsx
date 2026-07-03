import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Insights() {
  const [data, setData] = useState({
    income: 0,
    expense: 0,
    savings: 0,
    insights: [],
  });

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/insights", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
     <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">

    <Sidebar />

    <div className="flex-1 overflow-y-auto">

      <div className="max-w-7xl mx-auto p-8">
       <div className="mb-10">

<h1 className="text-5xl font-bold text-slate-800">

🤖 AI Financial Advisor

</h1>

<p className="text-slate-500 text-lg mt-3">

Personalized financial insights generated using your spending history.

</p>

</div>

        {/* Summary Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8  mb-8">

          <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-xl transition">
            <h2 className="text-gray-500">Income</h2>

            <p className="text-5xl font-bold text-green-600">
              ₹{data.income}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-xl transition">
            <h2 className="text-gray-500">Expense</h2>

            <p className="text-5xl font-bold text-red-600">
              ₹{data.expense}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-xl transition">
            <h2 className="text-gray-500">Savings</h2>

            <p className="text-5xl font-bold text-blue-600">
              ₹{data.savings}
            </p>
          </div>

        </div>
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-10">

<h2 className="text-2xl font-bold mb-6">

📈 Financial Health

</h2>

<div className="w-full bg-slate-200 rounded-full h-5">

<div

className="bg-green-500 h-5 rounded-full"

style={{

width:`${
Math.min(
(data.savings/(data.income||1))*100,
100
)
}%`

}}

>

</div>

</div>

<h1 className="text-5xl font-bold mt-6 text-green-600">

{Math.min(
Math.round(
(data.savings/(data.income||1))*100
),
100
)}%

</h1>

<p className="text-slate-500 mt-2">

Higher score means healthier finances.

</p>

</div>
        {/* AI Suggestions */}

        <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-xl transition">

          <h2 className="text-2xl font-bold mb-6">
            💡 AI Suggestions
          </h2>

          <div className="space-y-4">

            {data.insights.map((item, index) => (

              <div
                key={index}
                className="
flex
items-start
gap-4
bg-gradient-to-r
from-blue-50
to-indigo-50
border
border-blue-100
rounded-2xl
p-5
"
              >
                <>

<div className="text-3xl">

💡

</div>

<div className="text-slate-700">

{item}

</div>

</>
              </div>

            ))}

          </div>

        </div>

      </div>
      </div>
    </div>
  );
}

export default Insights;