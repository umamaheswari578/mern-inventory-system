// src/pages/Categories.jsx
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import CategoryCard from "../components/CategoryCard.jsx";

const Categories = () => {
  const categories = [
    {
      name: "Electronics",
      emoji: "🔌",
      image: "https://images.unsplash.com/photo-1510557880182-3d4d3c3f3f3f", // sample image
      units: 120,
      value: 45000,
      alerts: 0,
    },
    {
      name: "Clothing",
      emoji: "👕",
      image: "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg",
      units: 80,
      value: 2000,
      alerts: 2,
    },
    {
      name: "Sports",
      emoji: "🏀",
      image: "https://images.pexels.com/photos/40568/yoga-mat-exercise-fitness-40568.jpeg",
      units: 60,
      value: 1500,
      alerts: 1,
    },
    {
      name: "Books",
      emoji: "📚",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
      units: 200,
      value: 3000,
      alerts: 0,
    },
  ];

  return (
    <DashboardLayout>
      <h2 className="text-xl font-bold mb-4">🗂️ Categories</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <CategoryCard key={i} category={cat} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Categories;