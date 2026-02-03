// src/components/Charts/InventoryTrendChart.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const InventoryTrendChart = ({ data }) => (
  <div className="bg-white shadow rounded p-4 mb-6">
    <h2 className="text-lg font-bold mb-4">📈 Inventory Value Trend</h2>
    <LineChart width={500} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="value" stroke="#34d399" strokeWidth={2} />
    </LineChart>
  </div>
);

export default InventoryTrendChart;