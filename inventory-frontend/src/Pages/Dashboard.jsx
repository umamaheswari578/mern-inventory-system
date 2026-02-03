// src/pages/Dashboard.jsx
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import InventoryTrendChart from "../components/Charts/InventoryTrendChart.jsx";
import CategoryPieChart from "../components/Charts/CategoryPieChart.jsx";
import StockStatusBarChart from "../components/Charts/StockStatusBarChart.jsx";
import MonthlySalesChart from "../components/Charts/MonthlysalesChart.jsx";
import RevenueExpensesChart from "../components/Charts/RevenueExpensesChart.jsx";
import TopCategoriesChart from "../components/Charts/TopCategoriesChart.jsx";

const Dashboard = () => {
  // Summary stats
  const stats = [
    { label: "Total Inventory Value", value: "$599,905,523.92", emoji: "💰", change: 12.5 },
    { label: "Total Units", value: "6107", emoji: "📦", change: -3.2 },
    { label: "Average Price", value: "$14,316.42", emoji: "💲", change: null },
    { label: "Low Stock Alerts", value: "2", emoji: "⚠️", change: null },
  ];

  // Inventory trend data
  const trendData = [
    { month: "Jan", value: 350000000 },
    { month: "Feb", value: 400000000 },
    { month: "Mar", value: 450000000 },
    { month: "Apr", value: 500000000 },
    { month: "May", value: 599905523.92 },
  ];

  // Category distribution data
  const categoryData = [
    { name: "Electronics", value: 903599.55 },
    { name: "Clothing", value: 199.92 },
    { name: "Sports", value: 1279.68 },
    { name: "Books", value: 269.82 },
    { name: "Home & Garden", value: 0 },
  ];

  // Stock status data
  const stockStatus = [
    { status: "In Stock", units: 4 },
    { status: "Low Stock", units: 2 },
    { status: "Out of Stock", units: 1 },
  ];

  // Monthly sales data
  const salesData = [
    { month: "Jan", sales: 1200 },
    { month: "Feb", sales: 2100 },
    { month: "Mar", sales: 1800 },
    { month: "Apr", sales: 2400 },
    { month: "May", sales: 3200 },
  ];

  // Revenue vs Expenses data
  const revenueExpensesData = [
    { month: "Jan", revenue: 12000, expenses: 8000 },
    { month: "Feb", revenue: 15000, expenses: 9000 },
    { month: "Mar", revenue: 18000, expenses: 9500 },
    { month: "Apr", revenue: 20000, expenses: 11000 },
    { month: "May", revenue: 22000, expenses: 13000 },
  ];

  // Top categories data
  const topCategoriesData = [
    { name: "Electronics", value: 903599.55 },
    { name: "Clothing", value: 199.92 },
    { name: "Sports", value: 1279.68 },
    { name: "Books", value: 269.82 },
    { name: "Home & Garden", value: 0 },
  ];

  return (
    <DashboardLayout>
      <h2 className="text-xl font-bold mb-4">📊 Dashboard Overview</h2>

      {/* Summary Cards */}
      <SummaryCards stats={stats} />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InventoryTrendChart data={trendData} />
        <CategoryPieChart data={categoryData} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StockStatusBarChart data={stockStatus} />
        <MonthlySalesChart data={salesData} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RevenueExpensesChart data={revenueExpensesData} />
        <TopCategoriesChart data={topCategoriesData} />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;