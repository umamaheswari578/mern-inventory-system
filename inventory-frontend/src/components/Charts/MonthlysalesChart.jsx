// src/components/Charts/MonthlySalesChart.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const MonthlySalesChart = ({ data }) => (
  <div className="bg-white shadow rounded p-4 mb-6">
    <h2 className="text-lg font-bold mb-4">📈 Monthly Sales</h2>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default MonthlySalesChart;