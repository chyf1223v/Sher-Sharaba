import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaUserShield } from "react-icons/fa";

function ReaderRequest() {
  const [submissions, setSubmissions] = useState([]);
  const [userPermissions, setUserPermissions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = decodeJWT(token);
      setUserPermissions(decoded.permissions || []);
    }

    const fetchData = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/GetReader`);
        setSubmissions(data.data || data);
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
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/ApproveReader/${id}`);
      alert("Reader request approved!");
    } catch (err) {
      console.error("Error approving reader:", err);
    }
  };

  const handlePermissions = (id) => {
    navigate(`/permissions/${id}`);
  };

  const hasActionsPermission = userPermissions.includes("Actions");

  return (
    <div className="p-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">Reader Requests</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">#</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Name</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Email</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Mobile</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Interested In</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center px-4 py-4 text-gray-500">
                    No requests submitted yet.
                  </td>
                </tr>
              ) : (
                submissions.map((submission, index) => (
                  <tr key={submission._id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-sm">{index + 1}</td>
                    <td className="px-4 py-2 text-sm">{submission.name}</td>
                    <td className="px-4 py-2 text-sm">{submission.email}</td>
                    <td className="px-4 py-2 text-sm">{submission.mobile}</td>
                    <td className="px-4 py-2 text-sm">{submission.interestedIn}</td>
                    <td className="px-4 py-2 text-sm">
                      {hasActionsPermission ? (
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => handleApprove(submission._id)}
                            className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded flex items-center"
                          >
                            <FaCheckCircle className="mr-1" /> Approve
                          </button>
                          <button
                            onClick={() => handlePermissions(submission._id)}
                            className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded flex items-center"
                          >
                            <FaUserShield className="mr-1" /> Role Permissions
                          </button>
                        </div>
                      ) : (
                        <p className="text-gray-400">No permission</p>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReaderRequest;
