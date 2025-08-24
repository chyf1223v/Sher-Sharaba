import React, { useEffect, useState } from 'react';

const WritingPromptAndCards = () => {
  // Static placeholder, will be dynamic from API later
  const [dailyPrompt, setDailyPrompt] = useState("“अपने पूर्वजों की भाषा के माध्यम से वर्षा की ध्वनि का वर्णन करें। वे आकाश और पृथ्वी के बीच संबंध को कैसे देखते होंगे?”");

  const [articles, setArticles] = useState([
    {
      id: 1,
      title: "संरक्षित सौंदर्य",
      description: "प्रकृति के क्षणभंगुर खिलने को साहित्यिक स्मृति के पन्नों के भीतर कैद करने की नाज़ुक कला",
      imageUrl: "https://your-image-link-1.com",
    },
    {
      id: 2,
      title: "छंद और पंखुड़ियां",
      description: "जब कवि की कलम का प्रवाह वनस्पति अभिव्यक्ति के सुस्पष्ट रूपों के साथ नृत्य करता है",
      imageUrl: "https://your-image-link-2.com",
    },
    {
      id: 3,
      title: "जीवंत रचनाएँ",
      description: "कलात्मक प्रतिनिधित्व और प्रकृति की साँस लेती उपस्थिति के बीच की सीमा विलीन हो जाती है",
      imageUrl: "https://your-image-link-3.com",
    },
    {
      id: 4,
      title: "मूर्तिमय काव्य",
      description: "शब्द भौतिक रूप धारण करते हैं जब वे हवा, पानी और समय द्वारा आकार दिए गए तत्वों के साथ गुंथे होते हैं",
      imageUrl: "https://your-image-link-4.com",
    }
  ]);

  // In real project, fetch from backend
  // useEffect(() => {
  //   axios.get('/api/daily-prompt').then(res => setDailyPrompt(res.data.prompt));
  //   axios.get('/api/articles').then(res => setArticles(res.data));
  // }, []);

  return (
    <div className="bg-[#fdf4ee] py-12 px-4">
      {/* लेखन संकेत */}
      <div className="bg-white border-2 border-pink-100 rounded-2xl p-6 mb-12 max-w-6xl mx-auto shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-2">आज का लेखन संकेत</h2>
        <p className="text-pink-700 italic mb-4">{dailyPrompt}</p>
        <button className="bg-pink-100 hover:bg-pink-200 text-pink-700 font-medium py-2 px-4 rounded-full transition">
          अपनी रचना साझा करें
        </button>
      </div>

      {/* Cards section */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-pink-700">जहाँ कला और विवेक का संगम होता है।</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
        {articles.map(article => (
          <div
            key={article.id}
            className="bg-white rounded-xl overflow-hidden shadow-lg group transition hover:shadow-2xl"
          >
            <div className="relative">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="h-48 w-full object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all"></div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold mb-1 text-gray-800">{article.title}</h3>
              <p className="text-sm text-gray-600">{article.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WritingPromptAndCards;
