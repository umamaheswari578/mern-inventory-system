// src/components/Sidebar.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-4">
      <h2 className="text-xl font-bold mb-6">📊 Inventory System</h2>

      {/* Common links for all roles */}
      <ul>
        {(user?.role === "Admin" || user?.role === "Manager") && (
          <li className="mb-2">
            <Link to="/dashboard">Dashboard</Link>
          </li>
        )}

        {/* Products & Categories visible to Admin, Manager, User */}
        <li className="mb-2">
          <Link to="/products">Products</Link>
        </li>
        <li className="mb-2">
          <Link to="/categories">Categories</Link>
        </li>

        {/* Reports only for Admin & Manager */}
        {(user?.role === "Admin" || user?.role === "Manager") && (
          <li className="mb-2">
            <Link to="/reports">Reports</Link>
          </li>
        )}

        {/* Settings only for Admin */}
        {user?.role === "Admin" && (
          <li className="mb-2">
            <Link to="/settings">Settings</Link>
          </li>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;