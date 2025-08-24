import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SabhiLekhika = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/HindiFilters?language=hindi&categoryType=रचनाकार&category=लेखिका`);
        setList(res.data);
      } catch (err) {
        setError('डेटा लोड करने में त्रुटि हुई');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-pink-50 py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-pink-600 mb-6">✍️ सभी लेखिका</h2>
      {loading && <p className="text-center text-gray-600 animate-pulse">लोड हो रहा है...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {list.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded-xl shadow border hover:shadow-lg transition">
            {item.coverImage && (
              <img src={`${process.env.REACT_APP_API_URL}/uploads/media${item.coverImage}`} alt="cover" className="w-full h-40 object-cover rounded-md mb-4" />
            )}
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-pink-800 line-clamp-1">{item.title}</h3>
              <span className="bg-pink-100 text-pink-600 text-xs px-2 py-0.5 rounded-full">{item.type}</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
              <div className="bg-pink-200 text-pink-800 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold">
                {item.author?.charAt(0) || 'ल'}
              </div>
              <span className="line-clamp-1">{item.author || 'अज्ञात'}</span>
            </div>
            <p className="text-sm text-gray-600 mt-3 line-clamp-3">{item.description}</p>
            <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
              <div className="flex items-center gap-3">
                <span>👁 1.2K</span>
                <span>❤️ 320</span>
              </div>
              <a href="#" className="text-pink-600 hover:underline font-semibold">पूरा पढ़ें</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SabhiLekhika;
