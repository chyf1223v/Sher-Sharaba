import React, { useState } from 'react';

const kaalFilters = ['आदिकाल', 'भक्तिकाल', 'रीतिकाल', 'आधुनिक काल'];

const kaalData = {
  'आदिकाल': [
    {
      title: 'वीरगाथा',
      type: 'कविता',
      author: 'चंदबरदाई',
      excerpt: 'प्रथ्वी राज रासो में वीरों की कहानियाँ गूंजती हैं...',
      views: '1200',
      likes: '350',
    },
  ],
  'भक्तिकाल': [
    {
      title: 'राम भक्ति',
      type: 'दोहे',
      author: 'तुलसीदास',
      excerpt: 'श्रीरामचरितमानस में राम की महिमा का वर्णन...',
      views: '2100',
      likes: '650',
    },
    {
      title: 'प्रेम और भक्ति',
      type: 'पद',
      author: 'मीराबाई',
      excerpt: 'मैं तो सांवरे के रंग राची...',
      views: '1800',
      likes: '520',
    },
  ],
  'रीतिकाल': [
    {
      title: 'श्रृंगार रस',
      type: 'कविता',
      author: 'केशवदास',
      excerpt: 'रीति परंपरा में श्रृंगारिक सौंदर्य का अद्भुत चित्रण...',
      views: '1350',
      likes: '410',
    },
  ],
  'आधुनिक काल': [
    {
      title: 'जन चेतना',
      type: 'कविता',
      author: 'दिनकर',
      excerpt: 'क्रांति और जनभावनाओं की गर्जना करते शब्द...',
      views: '2500',
      likes: '900',
    },
    {
      title: 'स्त्री विमर्श',
      type: 'नव कविता',
      author: 'महादेवी वर्मा',
      excerpt: 'स्त्री स्वर की निःशब्द पुकार भी कविता है...',
      views: '1900',
      likes: '630',
    },
  ],
};

const KaalKhandPoetry = () => {
  const [selectedKaal, setSelectedKaal] = useState('आदिकाल');
  const poems = kaalData[selectedKaal] || [];

  return (
    <div className="bg-rose-50 py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-rose-600 mb-2">कालखंड के अनुसार रचनाएँ</h2>

      {/* Kaal Filter Buttons */}
      <div className="flex justify-center flex-wrap gap-3 mb-10">
        {kaalFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedKaal(filter)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              selectedKaal === filter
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
                {item.type}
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

export default KaalKhandPoetry;
