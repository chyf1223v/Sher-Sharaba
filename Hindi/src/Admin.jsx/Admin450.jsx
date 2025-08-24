import  { useState, useEffect } from 'react';
import AdminTabs from './AdminTabs';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Admin450 = () => {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      toast.error("Please login to access dashboard");
      navigate("/login2");
      return;
    }
    setLoggedInUser(user);

    const userPermissions = JSON.parse(localStorage.getItem("permissions"));
    console.log("Retrieved permissions from localStorage:", userPermissions);
    setPermissions(userPermissions || []);
  }, [navigate]);

  const handleLogOut = () => {
    toast.success("Logging out...");
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("permissions");

    setTimeout(() => {
      navigate("/login2");
    }, 1000);
  };

  const hasPermission = (permissionName) => {
    return permissions && permissions.includes(permissionName);
  };

  const hasSettingsPermission = hasPermission("settings");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-gray-900 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex space-x-6 items-center">
            <a href="#home" className="text-xl font-bold tracking-wide">Admin Dashboard</a>
            <div className="hidden sm:flex space-x-4">
              <a href="#home" className="hover:text-pink-300">Home</a>
              {hasPermission("reports") && (
                <a href="#reports" className="hover:text-pink-300">Reports</a>
              )}
              {hasSettingsPermission && (
                <a href="#settings" className="hover:text-pink-300">Settings</a>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm">Welcome, {loggedInUser}</span>
            <button
              onClick={handleLogOut}
              className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded flex items-center gap-2 transition"
            >
              <i className="bi bi-box-arrow-right"></i> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Dashboard Body */}
      <div className=" mx-auto px-4 py-6">
        <div className="bg-white p-6 rounded shadow-md">
          <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-4">
            {loggedInUser ? `Welcome to Your Dashboard, ${loggedInUser}` : "Welcome to Admin450"}
          </h2>
          <AdminTabs permissions={permissions} />
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default Admin450;
