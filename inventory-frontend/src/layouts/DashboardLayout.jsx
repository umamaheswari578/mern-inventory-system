// src/layouts/DashboardLayout.jsx
import { NavLink } from "react-router-dom";
import { BarChart3, ShoppingCart, FolderKanban, FileText, Settings } from "lucide-react";

const DashboardLayout = ({ children }) => {
  const linkClasses = ({ isActive }) =>
    `flex items-center space-x-2 px-3 py-2 rounded transition-colors ${
      isActive ? "bg-blue-500 text-white font-semibold" : "hover:bg-gray-200"
    }`;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-4 text-xl font-bold border-b flex items-center space-x-2">
          <ShoppingCart className="w-6 h-6 text-blue-500" />
          <span>Inventory</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <NavLink to="/dashboard" className={linkClasses}>
            <BarChart3 className="w-5 h-5" /> <span>Dashboard</span>
          </NavLink>
          <NavLink to="/products" className={linkClasses}>
            <ShoppingCart className="w-5 h-5" /> <span>Products</span>
          </NavLink>
          <NavLink to="/categories" className={linkClasses}>
            <FolderKanban className="w-5 h-5" /> <span>Categories</span>
          </NavLink>
          <NavLink to="/reports" className={linkClasses}>
            <FileText className="w-5 h-5" /> <span>Reports</span>
          </NavLink>
          <NavLink to="/settings" className={linkClasses}>
            <Settings className="w-5 h-5" /> <span>Settings</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 flex items-center space-x-1">
              <Settings className="w-5 h-5" /> <span>User</span>
            </span>
            <button className="bg-red-500 text-white px-3 py-1 rounded flex items-center space-x-1">
              <span>Logout</span>
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;