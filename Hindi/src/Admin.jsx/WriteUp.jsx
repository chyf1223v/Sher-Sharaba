import React, { useState } from 'react';

import Story from './Story';
import Poem from './Poem';
import Novelist from './Novelist';

const AllData = () => {
  const [activeTab, setActiveTab] = useState('कहानीकार');

  // 👉 सिर्फ़ टैब नाम बदले हैं
  const tabs = ['कहानीकार', 'गीतकार', 'उपन्यासकार'];

  return (
    <div className="p-4">
      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-300 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-semibold ${
              activeTab === tab
                ? 'border-b-4 border-blue-500 text-blue-700'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content - component same hi hain */}
      <div>
        {activeTab === 'कहानीकार' && <Story />}
        {activeTab === 'गीतकार' && <Poem />}
        {activeTab === 'उपन्यासकार' && <Novelist />}
      </div>
    </div>
  );
};

export default AllData;
