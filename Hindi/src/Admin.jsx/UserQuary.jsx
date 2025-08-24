import React, { useState } from "react";

// Note: This component requires axios to be installed in your project
import axios from "axios";

const UserQuery = () => {
  const [formData, setFormData] = useState({
    email: "",
    role: "",
    permissions: [],
  });

  const [submittedPermissions, setSubmittedPermissions] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // List of permissions based on the provided data
  const permissionOptions = [
    "Dashboard",
    "AdminPro",
    "allView",
    "FeaturredAuthor",
    "featuredSection",
    "addFeatured",
    "YoungAuthors",
    "events",
    "media",
    "GoogleForm",
    "connect",
    "addMedia",
    "requests",
    "Magazine",
    "Poem",
    "ReaderRequest",
    "Story",
    "Novelist",
    "pendingWriter",
    "addWriter",
    "writeUp",
    "addWriteUp",
    "TabbedAccordion",
    "AllUsers",
    "Roles"
  ];

  // Permission categories for better organization
  const permissionCategories = {
    "Admin Features": ["Dashboard", "AdminPro", "allView", "AllUsers", "Roles"],
    "Author Management": ["FeaturredAuthor", "featuredSection", "addFeatured", "YoungAuthors", "pendingWriter", "addWriter"],
    "Content Management": ["writeUp", "addWriteUp", "Magazine", "Poem", "Story", "Novelist"],
    "Other Features": ["events", "media", "GoogleForm", "connect", "addMedia", "requests", "ReaderRequest", "TabbedAccordion"]
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      permissions: checked
        ? [...prevState.permissions, value]
        : prevState.permissions.filter((permission) => permission !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Mock submission - replace with actual API call
      console.log("Submitting form data:", formData);
      
      // Actual API call (uncomment when using with your backend):
      await axios.post(`${import.meta.env.VITE_API_URL}/api/quary`, formData);
      
      setSubmittedPermissions(formData.permissions);
      setShowSuccess(true);
      setFormData({ email: "", role: "", permissions: [] });
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Error submitting query:", error);
      alert("Failed to submit. Please try again.");
    }
  };

  // Helper function to organize permissions by category
  const categorizePermissions = () => {
    let remainingPermissions = [...permissionOptions];
    
    // Create categorized permissions object
    const categorized = {};
    
    for (const [category, perms] of Object.entries(permissionCategories)) {
      categorized[category] = perms.filter(p => permissionOptions.includes(p));
      remainingPermissions = remainingPermissions.filter(p => !perms.includes(p));
    }
    
    // Add any uncategorized permissions
    if (remainingPermissions.length > 0) {
      categorized["Other"] = remainingPermissions;
    }
    
    return categorized;
  };

  const categorizedPermissions = categorizePermissions();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-blue-600 px-6 py-4">
            <h2 className="text-xl font-semibold text-white">Submit Your Interest</h2>
          </div>
          
          <div className="p-6">
            {showSuccess && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-4">
                Query submitted successfully!
              </div>
            )}
            
            <div onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                  Interested Role
                </label>
                <input
                  type="text"
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  placeholder="Enter your preferred role"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Permissions</h3>
                <p className="text-sm text-gray-600 mb-4">Select the permissions you're interested in</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(categorizedPermissions).map(([category, permissions]) => (
                    <div key={category} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                        <h4 className="font-medium text-gray-900">{category}</h4>
                      </div>
                      <div className="p-0">
                        <div className="divide-y divide-gray-200">
                          {permissions.map((permission) => (
                            <div key={permission} className="px-4 py-2">
                              <label className="flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  id={`permission-${permission}`}
                                  name="permissions"
                                  value={permission}
                                  checked={formData.permissions.includes(permission)}
                                  onChange={handleCheckboxChange}
                                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <span className="ml-2 text-sm text-gray-700">{permission}</span>
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleSubmit}
                  className="w-full max-w-xs bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>

        {submittedPermissions.length > 0 && (
          <div className="mt-6 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-green-600 px-6 py-4">
              <h3 className="text-lg font-semibold text-white">Selected Permissions</h3>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                {submittedPermissions.map((perm, index) => (
                  <span
                    key={index}
                    className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
                  >
                    {perm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserQuery;