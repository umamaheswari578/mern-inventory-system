import { useState } from "react";
import { useAuth } from "../Context/AuthContext.jsx";

const Settings = () => {
  const { user, login } = useAuth();

  // Profile
  const [email, setEmail] = useState(user?.email || "");
  const [role, setRole] = useState(user?.role || "User");
  const [editingProfile, setEditingProfile] = useState(false);

  const handleSaveProfile = () => {
    login(email, role);
    setEditingProfile(false);
    alert("Profile updated successfully!");
  };

  // Password
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [editingPassword, setEditingPassword] = useState(false);

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setEditingPassword(false);
    setNewPassword("");
    setConfirmPassword("");
    alert("Password changed successfully!");
  };

  // Notifications
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [lowStockAlerts, setLowStockAlerts] = useState(false);
  const [editingNotifications, setEditingNotifications] = useState(false);

  const handleSaveNotifications = () => {
    setEditingNotifications(false);
    alert("Notification preferences saved!");
  };

  // Preferences
  const [language, setLanguage] = useState("English");
  const [timezone, setTimezone] = useState("IST");
  const [editingPreferences, setEditingPreferences] = useState(false);

  const handleSavePreferences = () => {
    setEditingPreferences(false);
    alert("Preferences saved!");
  };

  // Privacy
  const [exported, setExported] = useState(false);
  const [editingPrivacy, setEditingPrivacy] = useState(false);

  const handleExportData = () => {
    setExported(true);
    alert("Your data has been exported!");
  };

  const handleDeleteAccount = () => {
    alert("Account deleted (demo).");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">⚙️ Settings</h1>

      {/* Profile */}
      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Profile</h2>

        {!editingProfile ? (
          <>
            <p>Email: {email}</p>
            <p>Role: {role}</p>
            <button
              onClick={() => setEditingProfile(true)}
              className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
            >
              Update Profile
            </button>
          </>
        ) : (
          <>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            >
              <option>Admin</option>
              <option>Manager</option>
              <option>User</option>
            </select>
            <button
              onClick={handleSaveProfile}
              className="bg-green-500 text-white px-4 py-2 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={() => setEditingProfile(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </>
        )}
      </div>

      {/* Security */}
      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Security</h2>

        {!editingPassword ? (
          <button
            onClick={() => setEditingPassword(true)}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Change Password
          </button>
        ) : (
          <>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            />
            <button
              onClick={handleChangePassword}
              className="bg-green-500 text-white px-4 py-2 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={() => setEditingPassword(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </>
        )}
      </div>

      {/* Notifications */}
      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Notifications</h2>

        {!editingNotifications ? (
          <>
            <p>Email Alerts: {emailAlerts ? "On" : "Off"}</p>
            <p>Low Stock Alerts: {lowStockAlerts ? "On" : "Off"}</p>
            <button
              onClick={() => setEditingNotifications(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Edit Notifications
            </button>
          </>
        ) : (
          <>
            <label className="block mb-2">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={() => setEmailAlerts(!emailAlerts)}
              />{" "}
              Email Alerts
            </label>
            <label className="block mb-4">
              <input
                type="checkbox"
                checked={lowStockAlerts}
                onChange={() => setLowStockAlerts(!lowStockAlerts)}
              />{" "}
              Low Stock Alerts
            </label>
            <button
              onClick={handleSaveNotifications}
              className="bg-green-500 text-white px-4 py-2 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={() => setEditingNotifications(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </>
        )}
      </div>

      {/* Preferences */}
      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Preferences</h2>

        {!editingPreferences ? (
          <>
            <p>Language: {language}</p>
            <p>Timezone: {timezone}</p>
            <button
              onClick={() => setEditingPreferences(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Edit Preferences
            </button>
          </>
        ) : (
          <>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            >
              <option>IST</option>
              <option>UTC</option>
            </select>
            <button
              onClick={handleSavePreferences}
              className="bg-green-500 text-white px-4 py-2 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={() => setEditingPreferences(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </>
        )}
      </div>

      {/* Privacy */}
      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">Privacy</h2>

        {!editingPrivacy ? (
          <>
            <p>Data Exported: {exported ? "Yes" : "No"}</p>
            <button
              onClick={() => setEditingPrivacy(true)}
              className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
            >
              Manage Privacy
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleExportData}
              className="bg-green-500 text-white px-4 py-2 rounded mr-2"
            >
              Export My Data
            </button>
            <button
              onClick={handleDeleteAccount}
              className="bg-red-500 text-white px-4 py-2 rounded mr-2"
            >
              Delete Account
            </button>
            <button
              onClick={() => setEditingPrivacy(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Settings;
