// src/components/Charts/StockStatusBarChart.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const StockStatusBarChart = ({ data }) => (
  <div className="bg-white shadow rounded p-4 mb-6">
    <h2 className="text-lg font-bold mb-4">📊 Stock Status Overview</h2>
    <BarChart width={400} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="status" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="units" fill="#60a5fa" />
    </BarChart>
  </div>
);

export default StockStatusBarChart;