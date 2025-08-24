import React, { useState, useEffect } from 'react';

const Roles = () => {
  const [roles, setRoles] = useState([]); // Stores all available roles
  const [selectedRole, setSelectedRole] = useState(''); // Stores the selected role name
  const [permissions, setPermissions] = useState([]); // Stores the permissions of the selected role
  const [availablePermissions] = useState([ // List of available permissions (checkboxes)
    "Dashbord", "AdminPro", "allView", "featuredSection", "FeaturredAuthor", "addFeatured",
    "YoungAuthors", "events", "GoogleForm", "media", "connect", "addMedia", "requests",
    "Magazine", "ReaderRequset", "Poem", "Story", "Novelist", "addWriter", "pendingWriter",
    "writeUp", "addWriteUp", "AllUsers", "TabbedAccordion", "Roles" ,"UserQuary", "QuaryReq" ,"Actions","Nibandh", "Geet", "Upanyaas" , "AllData","Kavita","AdminProfile"
  ]);
  const [newRole, setNewRole] = useState(''); // New role name for creation

  // Fetch roles from the backend
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/role`);
        const data = await response.json();
        setRoles(data); // Set roles based on the API response
      } catch (error) {
        console.error('Error fetching roles:', error);
      }
    };
    fetchRoles();
  }, []);

  // Fetch permissions for the selected role
  useEffect(() => {
    const fetchPermissions = async () => {
      if (selectedRole) {
        // Find the selected role from the roles array
        const selectedRoleObj = roles.find(role => role.name === selectedRole);
        if (selectedRoleObj) {
          // Set the permissions for the selected role
          setPermissions(selectedRoleObj.permissions);
        }
      } else {
        // Reset permissions if no role is selected
        setPermissions([]);
      }
    };

    fetchPermissions();
  }, [selectedRole, roles]); // Re-run the effect when selectedRole or roles change

  const handleCheckboxChange = (perm) => {
    setPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const handleSavePermissions = async () => {
    if (!selectedRole) {
      alert("Please select a role first.");
      return;
    }
    console.log("Selected Role:", selectedRole);  // Log the selected role name
    console.log("Permissions:", permissions);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/role/update-permissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: selectedRole, // Send the roleName as 'name' to match backend
          permissions: permissions,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert(`Permissions saved for "${selectedRole}"`);
      } else {
        alert(data.message || 'Error saving permissions');
      }
    } catch (error) {
      alert('Error saving permissions');
      console.error('Error:', error);
    }
  };

  const handleCreateRole = async () => {
    if (!newRole.trim()) {
      alert("Role name cannot be empty.");
      return;
    }

    if (roles.some((role) => role.name === newRole)) {
      alert("Role already exists.");
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/role/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newRole, permissions: [] }),
      });

      const data = await response.json();
      if (response.ok) {
        setRoles([...roles, { name: newRole }]);
        setNewRole('');
        alert(`Role "${newRole}" created successfully.`);
      } else {
        alert(data.message || 'Error creating role');
      }
    } catch (error) {
      alert('Error creating role');
      console.error('Error:', error);
    }
  };

  const formatPermissionLabel = (perm) => {
    return perm
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase());
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-8">Role & Permission Management</h2>

      <div className="flex flex-wrap gap-8">
        {/* Left: Role Selection and Permissions */}
        <div className="flex-1 min-w-80">
          <div className="mb-4">
            <label className="font-semibold">Select Role:</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="ml-2 p-1.5 border border-gray-300 rounded"
            >
              <option value="">-- Select Role --</option>
              {roles.map((role) => (
                <option key={role._id} value={role.name}>{role.name}</option>
              ))}
            </select>
          </div>

          <h4 className="text-lg font-semibold mb-3">Permissions</h4>
          <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto border border-gray-300 p-4 rounded">
            {availablePermissions.map((perm) => (
              <label 
                key={perm} 
                className={`flex items-center ${selectedRole ? 'opacity-100' : 'opacity-60'}`}
              >
                <input
                  type="checkbox"
                  disabled={!selectedRole}
                  checked={permissions.includes(perm)}
                  onChange={() => handleCheckboxChange(perm)}
                  className="mr-2"
                />
                {formatPermissionLabel(perm)}
              </label>
            ))}
          </div>

          <button
            onClick={handleSavePermissions}
            disabled={!selectedRole}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Save Permissions
          </button>

          {!selectedRole && (
            <p className="mt-2 text-gray-500">
              Select a role to enable permissions.
            </p>
          )}
        </div>

        {/* Right: Add Role */}
        <div className="flex-1 min-w-80">
          <h4 className="text-lg font-semibold mb-3">Create New Role</h4>
          <input
            type="text"
            placeholder="Enter new role"
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
          <button
            onClick={handleCreateRole}
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Add Role
          </button>
        </div>
      </div>
    </div>
  );
};

export default Roles;