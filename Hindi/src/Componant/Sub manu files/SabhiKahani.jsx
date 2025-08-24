import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SabhiKahani = () => {
  const [kahaniList, setKahaniList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchKahani = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/HindiFilters?language=hindi&type=कहानी`);
        setKahaniList(response.data);
      } catch (err) {
        setError('डेटा लोड करने में त्रुटि हुई');
      } finally {
        setLoading(false);
      }
    };

    fetchKahani();
  }, []);

  return (
    <div className="bg-orange-50 py-12 px-4">
      <h2 className="text-3xl font-bold text-center text-orange-600 mb-6">📖 सभी कहानियाँ</h2>

      {loading && <p className="text-center text-gray-600 animate-pulse">लोड हो रहा है...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {kahaniList.map((item) => (
            <div
              key={item._id}
              className="bg-white p-4 rounded-xl shadow border border-orange-100 hover:shadow-lg transition duration-300"
            >
              {/* Image */}
              {item.coverImage && (
                <img
                  src={`$${import.meta.env.VITE_API_URL}/uploads/media${item.coverImage}`}
                  alt="cover"
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
              )}

              {/* Title & Type */}
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-orange-800 line-clamp-1">{item.title}</h3>
                <span className="bg-orange-100 text-orange-600 text-xs px-2 py-0.5 rounded-full">{item.type}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
                <div className="bg-orange-200 text-orange-800 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold">
                  {item.author?.charAt(0) || 'अ'}
                </div>
                <span className="line-clamp-1">{item.author || 'अज्ञात रचनाकार'}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mt-3 line-clamp-3">{item.description}</p>

              {/* Footer */}
              <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                <div className="flex items-center gap-3">
                  <span>👁 1.2K</span>
                  <span>❤️ 320</span>
                </div>
                <a href="#" className="text-orange-600 hover:underline font-semibold">
                  पूरी कहानी पढ़ें
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SabhiKahani;
