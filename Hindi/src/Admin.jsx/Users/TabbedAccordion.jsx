import React, { useState } from 'react';
import { FaUserPlus, FaList, FaCog } from 'react-icons/fa';
import AddUsers from './AddUsers'; // Import your existing component

const TabbedAccordion = () => {
  const [activeTab, setActiveTab] = useState('users');

  // Render the selected tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'users':
        return <AddUsers />;
      case 'roles':
        return (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">Role Management</h3>
            <p className="text-gray-600">This section will allow you to manage user roles and permissions.</p>
            {/* Your role management component will be rendered here */}
          </div>
        );
      case 'settings':
        return (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">User Settings</h3>
            <p className="text-gray-600">Configure global user settings and defaults.</p>
            {/* Your settings component will be rendered here */}
          </div>
        );
      default:
        return <AddUsers />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Administration</h1>
        <p className="text-gray-500 mt-1">Manage all aspects of system users</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border">
        <div className="bg-white border-b border-gray-200 rounded-t-lg">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors ${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FaUserPlus className="mr-2" />
              User Management
            </button>
            <button
              onClick={() => setActiveTab('roles')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors ${
                activeTab === 'roles'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FaList className="mr-2" />
              Role Management
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors ${
                activeTab === 'settings'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FaCog className="mr-2" />
              Settings
            </button>
          </nav>
        </div>
        <div className="p-0">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default TabbedAccordion;