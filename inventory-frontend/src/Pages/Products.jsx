// src/pages/Products.jsx
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import ProductTable from "../components/ProductTable.jsx";

const Products = () => {
  const products = [
    {
      image: "https://images.unsplash.com/photo-1580894894512-399b7b6f9a3e?auto=format&fit=crop&w=80&q=80",
      name: "Wireless Bluetooth Headphones",
      sku: "ELEC-001",
      category: "Electronics",
      quantity: 45,
      price: 79.99,
    },
    {
      image: "https://images.unsplash.com/photo-1602810316763-6e4f3b6f9a3e?auto=format&fit=crop&w=80&q=80",
      name: "Organic Cotton T-Shirt",
      sku: "CLO-045",
      category: "Clothing",
      quantity: 8,
      price: 24.99,
    },
    {
      image: "https://images.unsplash.com/photo-1600180758890-6e4f3b6f9a3e?auto=format&fit=crop&w=80&q=80",
      name: "Stainless Steel Water Bottle",
      sku: "HOME-123",
      category: "Home & Garden",
      quantity: 0,
      price: 19.99,
    },
    {
      image: "https://images.unsplash.com/photo-1599058917212-6e4f3b6f9a3e?auto=format&fit=crop&w=80&q=80",
      name: "Yoga Mat Premium",
      sku: "SPT-089",
      category: "Sports",
      quantity: 32,
      price: 39.99,
    },
    {
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=80&q=80",
      name: "The Great Gatsby",
      sku: "BOOK-567",
      category: "Books",
      quantity: 18,
      price: 14.99,
    },
  ];

  return (
    <DashboardLayout>
      <h2 className="text-xl font-bold mb-4">🛍️ Products</h2>
      <ProductTable products={products} />
    </DashboardLayout>
  );
};

export default Products;