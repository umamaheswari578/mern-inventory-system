// src/components/ReportCard.jsx
const ReportCard = ({ report }) => {
  return (
    <div className="bg-white shadow rounded p-4 flex flex-col">
      <h2 className="text-lg font-bold mb-2">
        {report.emoji} {report.title}
      </h2>
      <p className="text-xl font-bold text-gray-800">{report.value}</p>
      <p
        className={`text-sm ${
          report.change > 0
            ? "text-green-500"
            : report.change < 0
            ? "text-red-500"
            : "text-gray-500"
        }`}
      >
        {report.change > 0
          ? `▲ ${report.change}% increase`
          : report.change < 0
          ? `▼ ${Math.abs(report.change)}% decrease`
          : "No change"}
      </p>
    </div>
  );
};

export default ReportCard;