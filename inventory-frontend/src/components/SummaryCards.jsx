// src/components/SummaryCards.jsx
const SummaryCards = ({ stats }) => (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
    {stats.map(({ label, value, emoji, change }, i) => (
      <div key={i} className="bg-white shadow rounded p-4">
        <h2 className="text-sm font-semibold text-gray-500">
          {emoji} {label}
        </h2>
        <p className="text-xl font-bold text-gray-800">{value}</p>
        {change !== null && (
          <p
            className={`text-sm ${
              change > 0 ? "text-green-500" : change < 0 ? "text-red-500" : "text-gray-500"
            }`}
          >
            {change > 0
              ? `▲ ${change}%`
              : change < 0
              ? `▼ ${Math.abs(change)}%`
              : "No change"}
          </p>
        )}
      </div>
    ))}
  </div>
);

export default SummaryCards;