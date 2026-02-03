// src/components/CategoryCard.jsx
const CategoryCard = ({ category }) => {
  return (
    <div className="bg-white shadow rounded p-4 flex flex-col items-center">
      {/* Category Image */}
      <img
        src={category.image}
        alt={category.name}
        className="w-16 h-16 object-cover rounded mb-3"
      />

      {/* Category Name */}
      <h2 className="text-lg font-bold mb-2">
        {category.emoji} {category.name}
      </h2>

      {/* Stats */}
      <p className="text-sm text-gray-600">📦 Units: {category.units}</p>
      <p className="text-sm text-gray-600">💰 Value: ${category.value.toFixed(2)}</p>
      <p
        className={`text-sm font-semibold ${
          category.alerts > 0 ? "text-red-500" : "text-green-500"
        }`}
      >
        {category.alerts > 0 ? `⚠️ ${category.alerts} Low Stock Alerts` : "✅ Stable"}
      </p>
    </div>
  );
};

export default CategoryCard;