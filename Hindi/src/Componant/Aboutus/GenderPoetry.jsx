import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart, FaEye } from "react-icons/fa";

const filters = ["कवि (पुरुष)", "कवयित्री (महिला)", "संग्रहीत कविताएँ"];
const genderMap = {
  "कवि (पुरुष)": "male",
  "कवयित्री (महिला)": "female",
  "संग्रहीत कविताएँ": "other",
};

const GenderPoetry = () => {
  const [selectedFilter, setSelectedFilter] = useState("कवि (पुरुष)");
  const [filteredPoems, setFilteredPoems] = useState([]);

  useEffect(() => {
    const fetchPoems = async () => {
      try {
        const gender = genderMap[selectedFilter];
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/genderType`, {
          params: { gender },
        });
        setFilteredPoems(res.data);
      } catch (err) {
        console.error("Error fetching poems:", err);
      }
    };

    fetchPoems();
  }, [selectedFilter]);

  return (
    <div className="bg-rose-50 py-10 px-4">
      <h2 className="text-center text-3xl font-bold text-rose-600 mb-2">
        शेर शराबा - लिंगानुसार काव्य संग्रह
      </h2>

      {/* Filters */}
      <div className="flex justify-center gap-4 flex-wrap mb-10">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition ${
              selectedFilter === filter
                ? "bg-rose-600 text-white"
                : "bg-white text-rose-600 border border-rose-400 hover:bg-rose-100"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {filteredPoems.map((poem, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-xl shadow border border-rose-100 relative"
          >
            {/* Type Badge */}
            <span className="absolute top-4 right-4 text-xs bg-rose-200 text-rose-700 px-3 py-1 rounded-full">
              {poem.type}
            </span>

            {/* Title (10-word limit) */}
            <h3 className="text-xl font-bold text-rose-800 mb-1">
              {
                poem.title
                  ?.split(" ")
                  .slice(0, 10)
                  .join(" ") + (poem.title?.split(" ").length > 10 ? "..." : "")
              }
            </h3>

            {/* Author */}
            <p className="text-sm text-gray-700 mb-2">👤 {poem.author}</p>

            {/* Description (100 char limit) */}
            <p className="whitespace-pre-wrap text-gray-600 text-sm">
              {poem.description?.slice(0, 100)}...
            </p>

            {/* Footer */}
            <div className="flex justify-between items-center text-sm text-gray-500 mt-4">
              <span className="flex items-center gap-1">
                <FaHeart className="text-rose-500" /> {poem.likes || "0"}
              </span>
              <span className="flex items-center gap-1">
                <FaEye className="text-gray-400" /> {poem.views || "0"}
              </span>
              <span className="text-rose-600 font-medium cursor-pointer hover:underline">
                आगे पढ़ें
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredPoems.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          कोई कविता नहीं मिली।
        </p>
      )}
    </div>
  );
};

export default GenderPoetry;
