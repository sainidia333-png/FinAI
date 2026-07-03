import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function IncomeExpenseChart({ income, expense }) {
  const data = [
    {
      name: "Finance",
      Income: income,
      Expense: expense,
    },
  ];

  return (
    <div className="h-96">
      <h2 className="text-xl font-bold mb-4">
        Income vs Expense
      </h2>

      <ResponsiveContainer width="100%" height={340}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="Income" fill="#16a34a" />
          <Bar dataKey="Expense" fill="#dc2626" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default IncomeExpenseChart;