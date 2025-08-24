import React, { useState, lazy, Suspense } from 'react';
import { FaUserShield, FaUsers, FaHandshake, FaUserTie, FaUserCog, FaUserEdit } from 'react-icons/fa';

const PlaceholderComponent = ({ title, description }) => (
  <div className="p-6 border rounded-lg bg-white shadow">
    <h5 className="text-lg font-semibold mb-2">{title}</h5>
    <p className="mb-2 text-gray-700">{description}</p>
    <p className="text-sm text-gray-400">Component content will be loaded here</p>
  </div>
);

const LoadingSpinner = () => (
  <div className="text-center py-10">
    <div className="animate-spin h-6 w-6 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
    <p className="text-blue-600 text-sm">Loading component...</p>
  </div>
);

const AddUsers = () => {
  const [activeMainTab, setActiveMainTab] = useState('doers');
  const [activeDoerSubtab, setActiveDoerSubtab] = useState('superadmin');
  const [activeBeneficiarySubtab, setActiveBeneficiarySubtab] = useState('author');
  const [activeMemberSubtab, setActiveMemberSubtab] = useState('donor');

  const tabConfig = {
    doers: [
      { id: 'superadmin', label: 'Super Admin', icon: <FaUserShield />, description: 'Users with complete system access and all permissions' },
      { id: 'admin', label: 'Admin', icon: <FaUserCog />, description: 'Users with administrative access to specific sections' },
      { id: 'manager', label: 'Manager', icon: <FaUserTie />, description: 'Users who can manage content and other users' },
      { id: 'editor', label: 'Editor', icon: <FaUserEdit />, description: 'Users who can edit and publish content' }
    ],
    beneficiaries: [
      { id: 'author', label: 'Author', icon: <FaUserEdit />, description: 'Users who create original content' },
      { id: 'participants', label: 'Participants', icon: <FaUsers />, description: 'Active users who engage with content' },
      { id: 'reader', label: 'Reader', icon: <FaUsers />, description: 'Users who primarily consume content' }
    ],
    members: [
      { id: 'donor', label: 'Donor', icon: <FaHandshake />, description: 'Users who provide financial support' },
      { id: 'partners', label: 'Partners', icon: <FaHandshake />, description: 'Organizations or individuals who collaborate with your platform' }
    ]
  };

  const renderActiveComponent = () => {
    let activeSubtab;
    switch (activeMainTab) {
      case 'doers':
        activeSubtab = activeDoerSubtab;
        break;
      case 'beneficiaries':
        activeSubtab = activeBeneficiarySubtab;
        break;
      case 'members':
        activeSubtab = activeMemberSubtab;
        break;
      default:
        activeSubtab = 'superadmin';
    }
    const currentTabConfig = tabConfig[activeMainTab].find(tab => tab.id === activeSubtab);
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <PlaceholderComponent title={currentTabConfig.label} description={currentTabConfig.description} />
      </Suspense>
    );
  };

  const handleSubtabSelect = (subtabKey) => {
    switch (activeMainTab) {
      case 'doers':
        setActiveDoerSubtab(subtabKey);
        break;
      case 'beneficiaries':
        setActiveBeneficiarySubtab(subtabKey);
        break;
      case 'members':
        setActiveMemberSubtab(subtabKey);
        break;
    }
  };

  const getCurrentActiveSubtab = () => {
    switch (activeMainTab) {
      case 'doers': return activeDoerSubtab;
      case 'beneficiaries': return activeBeneficiarySubtab;
      case 'members': return activeMemberSubtab;
      default: return '';
    }
  };

  return (
    <div className="px-6 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">User Management</h2>
        <p className="text-gray-500">Manage all user types in the system</p>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="border-b flex gap-2 px-4 pt-4">
          {['doers', 'beneficiaries', 'members'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveMainTab(tab)}
              className={`px-4 py-2 rounded-t-md font-semibold ${
                activeMainTab === tab ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-blue-600'
              }`}
            >
              {tab === 'doers' && <><FaUserShield className="inline mr-1" /> Doers <span className="ml-2 text-xs bg-blue-600 text-white px-2 py-0.5 rounded">Admin Users</span></>}
              {tab === 'beneficiaries' && <><FaUsers className="inline mr-1" /> Beneficiaries <span className="ml-2 text-xs bg-green-600 text-white px-2 py-0.5 rounded">Content Users</span></>}
              {tab === 'members' && <><FaHandshake className="inline mr-1" /> Members <span className="ml-2 text-xs bg-cyan-600 text-white px-2 py-0.5 rounded">Supporters</span></>}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/4 border-r p-4 bg-gray-50">
            <h5 className="text-lg font-semibold mb-1">User Types</h5>
            <p className="text-sm text-gray-500 mb-4">Select a user type to manage</p>
            <div className="space-y-2">
              {tabConfig[activeMainTab].map(subtab => (
                <button
                  key={subtab.id}
                  onClick={() => handleSubtabSelect(subtab.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded ${
                    getCurrentActiveSubtab() === subtab.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <span>{subtab.icon}</span> {subtab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full md:w-3/4 p-6">
            {renderActiveComponent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddUsers;
