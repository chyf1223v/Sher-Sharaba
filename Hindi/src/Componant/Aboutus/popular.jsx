import React, { useEffect, useState } from 'react';
import axios from 'axios';

const filters = ['सभी', 'कवि', 'उपन्यासकार', 'निबंधकार', 'नाटककार'];

const PopularWorks = () => {
  const [selectedFilter, setSelectedFilter] = useState('सभी');
  const [cardsData, setCardsData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleCards = 3;
  const maxIndex = Math.max(cardsData.length - visibleCards, 0);

 useEffect(() => {
  const fetchData = async () => {
    try {
      const params = {};
      if (selectedFilter && selectedFilter !== 'सभी') {
        params.category = selectedFilter;
      }

      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/pirshidh`, { params });

      console.log("📦 Data from backend:", response.data); // <-- DEBUGGING

      setCardsData(response.data);
      setCurrentIndex(0);
    } catch (error) {
      console.error('Error fetching data:', error.message);
    }
  };

  fetchData();
}, [selectedFilter]);


  const prev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : prev));
  };

  return (
    <div className="bg-rose-50 py-12 px-4 relative">
      <h2 className="text-3xl font-bold text-center text-rose-600 mb-6">
        प्रसिद्ध लेखक
      </h2>

      {/* Filters */}
      <div className="flex justify-center flex-wrap gap-3 mb-10">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              selectedFilter === filter
                ? 'bg-rose-600 text-white shadow'
                : 'bg-white text-rose-600 border border-rose-300 hover:bg-rose-100'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div className="relative max-w-6xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / visibleCards)}%)` }}
        >
          {cardsData.map((item, index) => (
            <div
              key={index}
              className="min-w-[calc(100%/3)] px-3"
              style={{ flex: `0 0 ${100 / visibleCards}%` }}
            >
              <div className="bg-white p-4 rounded-xl shadow border border-rose-100 h-full">
                {item.coverImage && (
                  <img
                    src={`${import.meta.env.VITE_API_URL}/uploads/media${item.coverImage}`}
                    alt="cover"
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
                )}

                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-rose-800 line-clamp-1">{item.title}</h3>
                  <span className="bg-rose-200 text-rose-700 px-2 py-0.5 text-xs rounded-full">
                    {item.type}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-700 mt-2">
                  <div className="bg-rose-100 text-rose-600 w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold">
                    {item.author?.charAt(0) || 'अ'}
                  </div>
                  <span className="line-clamp-1">{item.author}</span>
                </div>

                <p className="text-gray-600 text-sm mt-4 line-clamp-3">
                  {item.description}
                </p>

                <div className="flex justify-between items-center mt-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <span>👁 1.2K</span>
                    <span>❤️ 320</span>
                  </div>
                  <a href="#" className="text-rose-600 hover:underline font-semibold">
                    पूरी रचना पढ़ें
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {cardsData.length > visibleCards && (
          <>
            <button
              onClick={prev}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white border shadow px-2 py-1 rounded-full text-2xl text-rose-600 hover:bg-rose-100"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white border shadow px-2 py-1 rounded-full text-2xl text-rose-600 hover:bg-rose-100"
            >
              ›
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PopularWorks;
