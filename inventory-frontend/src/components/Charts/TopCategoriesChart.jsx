import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const TopCategoriesChart = ({ data }) => (
  <div className="bg-white shadow rounded p-4 mb-6">
    <h2 className="text-lg font-bold mb-4">📦 Top Categories by Value</h2>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart layout="vertical" data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" />
        <Tooltip />
        <Bar dataKey="value" fill="#3B82F6" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default TopCategoriesChart;