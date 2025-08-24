import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const Partnerships = () => {
  const [partnerships, setPartnerships] = useState([]);
  const [selectedPartnership, setSelectedPartnership] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPartnerships();
  }, []);

  const fetchPartnerships = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/PartnersData`);
      const data = await res.json();
      setPartnerships(data.partnerships);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching partnerships:', error.message);
      setError('Failed to load partnerships. Please try again later.');
      setLoading(false);
    }
  };

  const handleViewDetails = (partnership) => {
    setSelectedPartnership(partnership);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPartnership(null);
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Active</span>;
      case 'pending':
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">Pending</span>;
      case 'inactive':
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">Inactive</span>;
      default:
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">{status}</span>;
    }
  };

  return (
    <div className="w-full p-0">
      <div className="bg-white border-0 shadow-sm rounded-lg">
        <div className="bg-white p-4 border-b">
          <div className="flex justify-between items-center">
            <h4 className="text-xl font-semibold mb-0">All Partnerships</h4>
            <button 
              onClick={fetchPartnerships}
              className="px-3 py-1 text-sm border border-blue-500 text-blue-500 rounded hover:bg-blue-50"
            >
              Refresh
            </button>
          </div>
        </div>
        
        <div className="p-0">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-2">Loading partnerships...</p>
            </div>
          ) : error ? (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded m-3">
              {error}
            </div>
          ) : partnerships.length === 0 ? (
            <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded m-3">
              No partnerships found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full table-auto border-collapse">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-200 px-4 py-2 text-left">Name</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Contact Person</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Email</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Status</th>
                    <th className="border border-gray-200 px-4 py-2 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {partnerships.map((partnership, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-200 px-4 py-2 align-middle font-semibold">{partnership.name}</td>
                      <td className="border border-gray-200 px-4 py-2 align-middle">{partnership.contactPerson}</td>
                      <td className="border border-gray-200 px-4 py-2 align-middle">{partnership.email}</td>
                      <td className="border border-gray-200 px-4 py-2 align-middle">{getStatusBadge(partnership.status)}</td>
                      <td className="border border-gray-200 px-4 py-2 text-center align-middle">
                        <button 
                          onClick={() => handleViewDetails(partnership)}
                          className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
              <h3 className="text-lg font-semibold">
                {selectedPartnership?.name} - Partnership Details
              </h3>
              <button 
                onClick={handleCloseModal}
                className="p-1 hover:bg-gray-200 rounded"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              {selectedPartnership ? (
                <div className="space-y-6">
                  <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                    <div className="bg-white px-4 py-3 border-b">
                      <h5 className="text-lg font-semibold mb-0">Basic Information</h5>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Contact Person:</p>
                          <p>{selectedPartnership.contactPerson}</p>
                        </div>
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Email:</p>
                          <p>{selectedPartnership.email}</p>
                        </div>
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Phone:</p>
                          <p>{selectedPartnership.phone}</p>
                        </div>
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Location:</p>
                          <p>{selectedPartnership.location}</p>
                        </div>
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Partnership Type:</p>
                          <p>{selectedPartnership.partnershipTypes ? Object.keys(selectedPartnership.partnershipTypes).filter(key => selectedPartnership.partnershipTypes[key]).join(', ') : 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Partner Role:</p>
                          <p>{selectedPartnership.partnerRole}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {selectedPartnership.financeDetails && (
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                      <div className="bg-white px-4 py-3 border-b">
                        <h5 className="text-lg font-semibold mb-0">Finance Details</h5>
                      </div>
                      <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Contribution Amount:</p>
                            <p>{selectedPartnership.financeDetails.contributionAmount}</p>
                          </div>
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Payment Mode:</p>
                            <p>{selectedPartnership.financeDetails.paymentMode}</p>
                          </div>
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Total Donation Amount:</p>
                            <p>{selectedPartnership.financeDetails.totalDonationAmount}</p>
                          </div>
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Donation Frequency:</p>
                            <p>{selectedPartnership.financeDetails.donationFrequency}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedPartnership.resourceDetails && (
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                      <div className="bg-white px-4 py-3 border-b">
                        <h5 className="text-lg font-semibold mb-0">Resource Partner Details</h5>
                      </div>
                      <div className="p-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Resource Types:</p>
                            <p>{selectedPartnership.resourceDetails.resourceTypes.join(', ')}</p>
                          </div>
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Resource Description:</p>
                            <p>{selectedPartnership.resourceDetails.resourceDescription}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedPartnership.teamDetails && (
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                      <div className="bg-white px-4 py-3 border-b">
                        <h5 className="text-lg font-semibold mb-0">Team Partner Details</h5>
                      </div>
                      <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="mb-3 md:col-span-2">
                            <p className="mb-1 font-semibold">Services Provided:</p>
                            <p>{selectedPartnership.teamDetails.servicesProvided.join(', ')}</p>
                          </div>
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Collaboration Mode:</p>
                            <p>{selectedPartnership.teamDetails.collaborationMode}</p>
                          </div>
                          <div className="mb-3">
                            <p className="mb-1 font-semibold">Service Duration:</p>
                            <p>{selectedPartnership.teamDetails.serviceDuration}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                    <div className="bg-white px-4 py-3 border-b">
                      <h5 className="text-lg font-semibold mb-0">Additional Information</h5>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 gap-4">
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Experience:</p>
                          <p>{selectedPartnership.experience}</p>
                        </div>
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Reason for Partnership:</p>
                          <p>{selectedPartnership.reason}</p>
                        </div>
                        <div className="mb-3">
                          <p className="mb-1 font-semibold">Additional Comments:</p>
                          <p>{selectedPartnership.additionalComments || 'None'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p>No details available.</p>
                </div>
              )}
            </div>
            
            <div className="bg-gray-50 px-6 py-4 border-t flex justify-end">
              <button 
                onClick={handleCloseModal}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Partnerships;