import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SabhiUpanyaskar = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/HindiFilters?language=hindi&categoryType=रचनाकार&category=उपन्यासकार`);
        setData(res.data);
      } catch (err) {
        setError('डेटा लोड करने में त्रुटि हुई');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-orange-50 py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-orange-600 mb-6">📚 सभी उपन्यासकार</h2>
      {loading && <p className="text-center text-gray-600 animate-pulse">लोड हो रहा है...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {data.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded-xl shadow border hover:shadow-lg transition">
            {item.coverImage && (
              <img src={`${import.meta.env.VITE_API_URL}/uploads/${item.coverImage}`} alt="cover" className="w-full h-40 object-cover rounded-md mb-4" />
            )}
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-orange-800 line-clamp-1">{item.title}</h3>
              <span className="bg-orange-100 text-orange-600 text-xs px-2 py-0.5 rounded-full">{item.type}</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
              <div className="bg-orange-200 text-orange-800 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold">
                {item.author?.charAt(0) || 'उ'}
              </div>
              <span className="line-clamp-1">{item.author || 'अज्ञात'}</span>
            </div>
            <p className="text-sm text-gray-600 mt-3 line-clamp-3">{item.description}</p>
            <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
              <div className="flex items-center gap-3">
                <span>👁 860</span>
                <span>❤️ 200</span>
              </div>
              <a href="#" className="text-orange-600 hover:underline font-semibold">पूरा पढ़ें</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SabhiUpanyaskar;
