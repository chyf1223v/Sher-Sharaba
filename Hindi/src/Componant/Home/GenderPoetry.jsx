import React, { useState } from 'react';

const genderFilters = ['कवि (पुरुष)', 'कवयित्री (महिला)', 'संग्रहीत कविताएँ'];

const genderData = {
  'कवि (पुरुष)': [
    {
      title: 'विरह की व्यथा',
      type: 'गीत',
      author: 'सूरदास',
      excerpt: 'विरह में डूबा हृदय, सदा कृष्ण को पुकारे...',
      views: '1.2k',
      likes: '410',
    },
    {
      title: 'आज़ादी की पुकार',
      type: 'कविता',
      author: 'रामधारी सिंह दिनकर',
      excerpt: 'खून से लिखी जाएगी इंकलाब की कहानी...',
      views: '2.4k',
      likes: '620',
    },
  ],
  'कवयित्री (महिला)': [
    {
      title: 'प्रकृति की पुकार',
      type: 'कविता',
      author: 'महादेवी वर्मा',
      excerpt: 'बिखरती धूप की रेखाओं में आत्मा की झलक है...',
      views: '1.5k',
      likes: '500',
    },
    {
      title: 'चुप्पी की आवाज़',
      type: 'ग़ज़ल',
      author: 'अनामिका',
      excerpt: 'स्त्रियों की चुप्पी भी विद्रोह है...',
      views: '870',
      likes: '300',
    },
  ],
  'संग्रहीत कविताएँ': [
    {
      title: 'अतीत की छाया',
      type: 'कविता',
      author: 'अज्ञेय',
      excerpt: 'अतीत की परछाइयाँ वर्तमान में बोलती हैं...',
      views: '900',
      likes: '320',
    },
    {
      title: 'अंतरात्मा का संवाद',
      type: 'छंद',
      author: 'हरिवंश राय बच्चन',
      excerpt: 'मधुशाला के प्यालों में जीवन का दर्शन...',
      views: '1.9k',
      likes: '580',
    },
  ],
};

const GenderPoetry = () => {
  const [selectedGender, setSelectedGender] = useState('कवि (पुरुष)');

  const poems = genderData[selectedGender] || [];

  return (
    <div className="bg-rose-50 py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-rose-600 mb-2">लिंग के अनुसार रचनाएँ</h2>

      {/* Gender Filters */}
      <div className="flex justify-center flex-wrap gap-3 mb-10">
        {genderFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedGender(filter)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              selectedGender === filter
                ? 'bg-rose-600 text-white shadow'
                : 'bg-white text-rose-600 border border-rose-300 hover:bg-rose-100'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {poems.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow border border-rose-100 h-full"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-rose-800">{item.title}</h3>
              <span className="bg-rose-200 text-rose-700 px-2 py-0.5 text-xs rounded-full">
                {item.ttype}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
              <div className="bg-rose-100 text-rose-600 w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold">
                {item.author[0]}
              </div>
              <span>{item.author}</span>
            </div>

            <p className="text-gray-600 text-sm mt-4">{item.excerpt}</p>

            <div className="flex justify-between items-center mt-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span>👁 {item.views}</span>
                <span>❤️ {item.likes}</span>
              </div>
              <a href="#" className="text-rose-600 hover:underline font-semibold">
                पूरी कविता पढ़ें
              </a>
            </div>
          </div>
        ))}
      </div>

      {poems.length === 0 && (
        <p className="text-center text-gray-500 mt-10">कोई रचनाएँ उपलब्ध नहीं हैं।</p>
      )}
    </div>
  );
};

export default GenderPoetry;
