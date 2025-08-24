import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const Poem = () => {
  const [geetList, setGeetList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const navigate = useNavigate();

  // ✅ Edit बटन के लिए navigation handler (SweetAlert वाला हटाया गया)
  const handleEdit = (geet) => {
    navigate(`/admin/edit-geet/${geet._id}`);
  };

  useEffect(() => {
    fetchGeet();
  }, []);

  const fetchGeet = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/HindiFilters?language=hindi&type=गीत`
      );
      setGeetList(response.data);
      setFilteredList(response.data);
    } catch (err) {
      setError('डेटा लोड करने में त्रुटि हुई');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "क्या आप हटाना चाहते हैं?",
      text: "यह गीत स्थायी रूप से हट जाएगा!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "हाँ, हटाएं!",
      cancelButtonText: "रद्द करें"
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/api/deleteStory/${id}`);
        Swal.fire("हटा दिया गया!", "गीत सफलतापूर्वक हटाया गया।", "success");
        fetchGeet();
      } catch (err) {
        Swal.fire("त्रुटि", "गीत को हटाया नहीं जा सका।", "error");
      }
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const filtered = geetList.filter((item) =>
      item.title?.toLowerCase().includes(value)
    );
    setFilteredList(filtered);
  };

  return (
    <div className="bg-green-50 py-12 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-green-600">🎵 सभी गीत (Admin)</h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="गीत खोजें..."
              value={search}
              onChange={handleSearch}
              className="px-3 py-1 border rounded shadow-sm"
            />
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded ${viewMode === 'grid' ? 'bg-green-600 text-white' : 'bg-white border'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded ${viewMode === 'list' ? 'bg-green-600 text-white' : 'bg-white border'}`}
            >
              List
            </button>
          </div>
        </div>

        {loading && <p className="text-center text-gray-600 animate-pulse">लोड हो रहा है...</p>}
        {error && <p className="text-center text-red-600">{error}</p>}

        {!loading && !error && filteredList.length === 0 && (
          <p className="text-center text-gray-500">कोई गीत उपलब्ध नहीं है।</p>
        )}

        {!loading && !error && filteredList.length > 0 && (
          <div
            className={`${
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'flex flex-col gap-4'
            }`}
          >
            {filteredList.map((item) => (
              <div
                key={item._id}
                className={`bg-white p-4 rounded-xl shadow border border-green-100 hover:shadow-lg transition duration-300 relative ${
                  viewMode === 'list' ? 'flex gap-4' : ''
                }`}
              >
                {item.coverImage && (
                  <img
                    src={`${import.meta.env.VITE_API_URL}/uploads/media/${item.coverImage}`}
                    alt="cover"
                    className={`${
                      viewMode === 'grid' ? 'w-full h-40' : 'w-36 h-36'
                    } object-cover rounded-md mb-4`}
                  />
                )}

                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-green-800 line-clamp-1">{item.title}</h3>
                    <span className="bg-green-100 text-green-600 text-xs px-2 py-0.5 rounded-full">{item.type}</span>
                  </div>

                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-700">
                    <div className="bg-green-200 text-green-800 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold">
                      {item.author?.charAt(0) || 'अ'}
                    </div>
                    <span className="line-clamp-1">{item.author || 'अज्ञात रचनाकार'}</span>
                  </div>

                  <p className="text-sm text-gray-600 mt-3 line-clamp-3">{item.description}</p>

                  <div className="flex justify-between items-center mt-auto text-sm text-gray-500 pt-4">
                    <div className="flex items-center gap-3">
                      <span>👁 1.2K</span>
                      <span>❤️ 320</span>
                    </div>
                    <a href="#" className="text-green-600 hover:underline font-semibold">
                      पूरा गीत पढ़ें
                    </a>
                  </div>
                </div>

                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="px-2 py-1 text-xs bg-yellow-200 hover:bg-yellow-300 text-yellow-800 rounded"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="px-2 py-1 text-xs bg-red-200 hover:bg-red-300 text-red-800 rounded"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Poem;
 