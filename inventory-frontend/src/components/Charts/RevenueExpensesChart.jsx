import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from "recharts";

const RevenueExpensesChart = ({ data }) => (
  <div className="bg-white shadow rounded p-4 mb-6">
    <h2 className="text-lg font-bold mb-4">💸 Revenue vs Expenses</h2>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="revenue" fill="#10B981" name="Revenue" />
        <Bar dataKey="expenses" fill="#EF4444" name="Expenses" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default RevenueExpensesChart;