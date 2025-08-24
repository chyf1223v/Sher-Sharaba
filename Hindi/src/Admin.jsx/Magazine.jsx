import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaCheckCircle, FaUserShield } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Magazine() {
  const [GetMagazine, setGetMagazine] = useState([]);
  const [userPermissions, setUserPermissions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      const decodedToken = decodeJWT(token);
      setUserPermissions(decodedToken.permissions || []);
    }

    const fetchData = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/GetMagazine`);
        setGetMagazine(response.data.data || response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const decodeJWT = (token) => {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64).split('').map(c =>
        '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
      ).join('')
    );
    return JSON.parse(jsonPayload);
  };

  const handleEdit = (id) => {
    alert(`Edit function triggered for ID: ${id}`);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/DeleteMagazine/${id}`);
      setGetMagazine((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Error deleting submission:", error);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`${process.env.REACT_APP_API_URL}/api/ApproveMagazine/${id}`);
      alert("Request Approved");
    } catch (error) {
      console.error("Error approving request:", error);
    }
  };

  const handlePermissions = (user) => {
    setSelectedUser(user);
    setNewRole(user.role || "user");
    setShowModal(true);
  };

  const handleRoleUpdate = async () => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/UpdateRole/${selectedUser._id}`, {
        role: newRole,
      });
      alert("Role updated successfully");
      setGetMagazine((prev) =>
        prev.map(item => item._id === selectedUser._id ? { ...item, role: newRole } : item)
      );
      setShowModal(false);
    } catch (error) {
      console.error("Error updating role:", error);
      alert("Failed to update role");
    }
  };

  const hasActionsPermission = userPermissions.includes("Actions");

  return (
    <div className="p-6">
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Magazine Submissions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 font-semibold">#</th>
                <th className="px-6 py-3 font-semibold">Name</th>
                <th className="px-6 py-3 font-semibold">Email</th>
                <th className="px-6 py-3 font-semibold">Genre</th>
                <th className="px-6 py-3 font-semibold">Theme</th>
                <th className="px-6 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {GetMagazine.map((submission, index) => (
                <tr key={submission._id} className="border-t">
                  <td className="px-6 py-4">{index + 1}</td>
                  <td className="px-6 py-4">{submission.name}</td>
                  <td className="px-6 py-4">{submission.email}</td>
                  <td className="px-6 py-4">{submission.genre}</td>
                  <td className="px-6 py-4">{submission.theme}</td>
                  <td className="px-6 py-4 space-x-2">
                    {hasActionsPermission ? (
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => handleApprove(submission._id)} className="bg-green-500 text-white px-3 py-1 rounded text-sm flex items-center">
                          <FaCheckCircle className="mr-1" /> Approve
                        </button>
                        <button onClick={() => handlePermissions(submission)} className="bg-blue-600 text-white px-3 py-1 rounded text-sm flex items-center">
                          <FaUserShield className="mr-1" /> Role
                        </button>
                        <button onClick={() => handleEdit(submission._id)} className="bg-indigo-500 text-white px-3 py-1 rounded text-sm">
                          <FiEdit />
                        </button>
                        <button onClick={() => handleDelete(submission._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                          <FiTrash2 />
                        </button>
                      </div>
                    ) : (
                      <p className="text-gray-400 italic">No permission</p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Update Role</h3>
            <p className="mb-1"><strong>ID:</strong> {selectedUser._id}</p>
            <p className="mb-1"><strong>Name:</strong> {selectedUser.name}</p>
            <p className="mb-4"><strong>Email:</strong> {selectedUser.email}</p>

            <label className="block mb-2 font-medium">Change Role</label>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 mb-4"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="moderator">Moderator</option>
            </select>

            <div className="flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Close</button>
              <button onClick={handleRoleUpdate} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Update</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Magazine;
