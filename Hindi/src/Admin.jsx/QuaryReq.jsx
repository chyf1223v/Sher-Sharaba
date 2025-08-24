import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const QueryReq = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  useEffect(() => {
    fetchQueries();
  }, []);

  const fetchQueries = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:3000/api/GetQuary`);
      setQueries(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching queries:", err);
      setError("Failed to fetch queries. Please check server connection.");
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const payload = { status: newStatus };
      if (newStatus === 'rejected' && rejectionReason) {
        payload.rejectionReason = rejectionReason;
      }

      await axios.put(`http://localhost:3000/api/UpdateQueryStatus/${id}`, payload);
      fetchQueries();
      setShowDetailModal(false);
      setRejectionReason("");

      Swal.fire({
        icon: 'success',
        title: `Query ${newStatus === 'approved' ? 'Approved' : 'Rejected'} Successfully`,
        showConfirmButton: false,
        timer: 1500
      });

    } catch (error) {
      console.error('Error updating query status:', error);
      Swal.fire({
        icon: 'error',
        title: 'Failed to update status',
        text: 'Please try again later.'
      });
    }
  };

  const handleQuerySelect = (query) => {
    setSelectedQuery(query);
    setShowDetailModal(true);
  };

  const closeModal = () => {
    setShowDetailModal(false);
    setSelectedQuery(null);
    setRejectionReason("");
  };

  const filteredQueries = queries.filter(query => {
    if (filterStatus !== "all" && query.status !== filterStatus) {
      return false;
    }
    if (searchTerm && !query.email.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    return true;
  });

  const getBadgeColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center">
        <div className="text-center">
          <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
          <p className="mt-3 text-lg text-gray-600">Loading queries...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white shadow-sm mb-6">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl font-semibold">Permission Requests Dashboard</h1>
            <div className="flex-grow flex justify-end">
              <div className="hidden md:flex space-x-4 mr-6">
                <button 
                  onClick={() => setFilterStatus("all")}
                  className={`px-3 py-2 rounded-md ${filterStatus === "all" ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  All
                </button>
                <button 
                  onClick={() => setFilterStatus("pending")}
                  className={`px-3 py-2 rounded-md ${filterStatus === "pending" ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  Pending
                </button>
                <button 
                  onClick={() => setFilterStatus("approved")}
                  className={`px-3 py-2 rounded-md ${filterStatus === "approved" ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  Approved
                </button>
                <button 
                  onClick={() => setFilterStatus("rejected")}
                  className={`px-3 py-2 rounded-md ${filterStatus === "rejected" ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  Rejected
                </button>
              </div>
              <div className="flex">
                <input
                  type="search"
                  placeholder="Search by email"
                  className="border rounded-l px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button 
                  onClick={fetchQueries}
                  className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600 transition"
                >
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-6">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}
        
        {!error && filteredQueries.length === 0 && (
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-6">
            No queries found {filterStatus !== "all" ? `with status "${filterStatus}"` : ""}.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQueries.map((query) => (
            <div 
              key={query._id}
              className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleQuerySelect(query)}
            >
              <div className="px-4 py-3 bg-gray-50 flex justify-between items-center">
                <h3 className="font-medium text-gray-800">{query.email}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(query.status || 'pending')}`}>
                  {query.status || "pending"}
                </span>
              </div>
              
              <div className="p-4">
                <p className="text-gray-600 mb-4">Role: {query.role}</p>
                
                <div className="mb-4">
                  <p className="font-medium text-gray-800 mb-2">Permissions Requested:</p>
                  <div className="flex flex-wrap gap-2">
                    {query.permissions.slice(0, 3).map((perm, idx) => (
                      <span key={idx} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm">
                        {perm}
                      </span>
                    ))}
                    {query.permissions.length > 3 && (
                      <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">
                        +{query.permissions.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                {query.status === "pending" && (
                  <div className="flex justify-between mt-4">
                    <button
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusChange(query._id, 'approved');
                      }}
                    >
                      Approve
                    </button>
                    <button
                      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuerySelect(query);
                      }}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showDetailModal && selectedQuery && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center">
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={closeModal}
            ></div>
            
            <div className="inline-block bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:max-w-4xl sm:w-full">
              <div className="bg-gray-50 px-4 py-3 border-b">
                <h3 className="text-lg font-medium text-gray-900">Query Details</h3>
                <button 
                  onClick={closeModal}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="px-4 py-5 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-gray-600"><span className="font-medium">Email:</span> {selectedQuery.email}</p>
                    <p className="text-gray-600"><span className="font-medium">Role:</span> {selectedQuery.role}</p>
                    <p className="text-gray-600">
                      <span className="font-medium">Status:</span>{" "}
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getBadgeColor(selectedQuery.status || 'pending')}`}>
                        {selectedQuery.status || "pending"}
                      </span>
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600"><span className="font-medium">Created:</span> {new Date(selectedQuery.createdAt).toLocaleString()}</p>
                    {selectedQuery.updatedAt && (
                      <p className="text-gray-600"><span className="font-medium">Last Updated:</span> {new Date(selectedQuery.updatedAt).toLocaleString()}</p>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <p className="font-medium text-gray-800 mb-3">Permissions Requested:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedQuery.permissions.map((perm, idx) => (
                      <span 
                        key={idx}
                        className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm flex items-center"
                      >
                        {perm}
                        {perm === "admin" && (
                          <span className="ml-2 bg-red-100 text-red-800 px-2 py-0.5 rounded-full text-xs">
                            Requires approval
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedQuery.status === "pending" && (
                  <div className="pt-4 border-t">
                    <h4 className="font-medium text-gray-800 mb-3">Action</h4>
                    <div className="mb-4">
                      <label className="block text-gray-700 text-sm font-medium mb-2">
                        Rejection Reason (optional)
                      </label>
                      <textarea
                        className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                        rows={3}
                        placeholder="Provide a reason for rejection"
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                      />
                    </div>
                    <div className="flex justify-end space-x-3">
                      <button
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                        onClick={() => handleStatusChange(selectedQuery._id, 'approved')}
                      >
                        Approve Request
                      </button>
                      <button
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                        onClick={() => handleStatusChange(selectedQuery._id, 'rejected')}
                      >
                        Reject Request
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="bg-gray-50 px-4 py-3 flex justify-end">
                <button
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition"
                  onClick={closeModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QueryReq;