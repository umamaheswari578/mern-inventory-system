// src/pages/Reports.jsx
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import ReportCard from "../components/ReportCard.jsx";

const Reports = () => {
  const reports = [
    {
      title: "Revenue",
      emoji: "💰",
      value: "$120,000",
      change: 15.2,
    },
    {
      title: "Expenses",
      emoji: "💸",
      value: "$45,000",
      change: -5.1,
    },
    {
      title: "Sales",
      emoji: "🛒",
      value: "3,210",
      change: 8.4,
    },
    {
      title: "New Customers",
      emoji: "👥",
      value: "420",
      change: 12.0,
    },
  ];

  return (
    <DashboardLayout>
      <h2 className="text-xl font-bold mb-4">📑 Reports</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reports.map((r, i) => (
          <ReportCard key={i} report={r} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Reports;