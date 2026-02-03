// src/components/ProductTable.jsx
import { formatPrice } from "../utils/formatPrice";
import { Edit, Trash2 } from "lucide-react";

const ProductTable = ({ products }) => (
  <div className="overflow-x-auto bg-white shadow rounded p-4">
    <h2 className="text-xl font-bold mb-4">Product Management</h2>
    <table className="min-w-full table-auto">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-2">Image</th>
          <th className="px-4 py-2">Name</th>
          <th className="px-4 py-2">SKU</th>
          <th className="px-4 py-2">Category</th>
          <th className="px-4 py-2">Quantity</th>
          <th className="px-4 py-2">Price</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p, i) => (
          <tr key={i} className="border-t hover:bg-gray-50 transition">
            <td className="px-4 py-2">
              <div className="w-16 h-16 overflow-hidden rounded shadow">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </td>
            <td className="px-4 py-2 font-medium">{p.name}</td>
            <td className="px-4 py-2">{p.sku}</td>
            <td className="px-4 py-2">{p.category}</td>
            <td className="px-4 py-2">{p.quantity}</td>
            <td className="px-4 py-2">{formatPrice(p.price)}</td>
            <td
              className={`px-4 py-2 font-semibold ${
                p.quantity === 0
                  ? "text-red-500"
                  : p.quantity < 10
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}
            >
              {p.quantity === 0
                ? "Out of Stock"
                : p.quantity < 10
                ? "Low Stock"
                : "In Stock"}
            </td>
            <td className="px-4 py-2 space-x-2 flex">
              <button className="text-blue-500 hover:underline flex items-center space-x-1">
                <Edit className="w-4 h-4" /> <span>Edit</span>
              </button>
              <button className="text-red-500 hover:underline flex items-center space-x-1">
                <Trash2 className="w-4 h-4" /> <span>Delete</span>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ProductTable;