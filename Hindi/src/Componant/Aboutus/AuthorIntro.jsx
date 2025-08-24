import React, { useState, useEffect } from 'react';
import {
  Heart,
  Eye,
  ArrowLeft,
  ArrowRight,
  Feather,
  BookOpen,
  Book,
  Music,
} from 'lucide-react';

const filters = ['सभी', 'नए', 'प्रसिद्ध', 'सुप्रसिद्ध', 'महान'];
const types = [
  { label: 'कवि', icon: <Feather className="inline-block mr-1 w-4 h-4" /> },
  { label: 'कहानीकार', icon: <BookOpen className="inline-block mr-1 w-4 h-4" /> },
  { label: 'उपन्यासकार', icon: <Book className="inline-block mr-1 w-4 h-4" /> },
  { label: 'गीतकार', icon: <Music className="inline-block mr-1 w-4 h-4" /> },
];

const AuthorIntro = () => {
  const [selectedFilter, setSelectedFilter] = useState('सभी');
  const [selectedType, setSelectedType] = useState('कवि');
  const [filteredAuthors, setFilteredAuthors] = useState([]);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const params = new URLSearchParams();
        if (selectedType) params.append('type', selectedType);
        if (selectedFilter !== 'सभी') params.append('category', selectedFilter);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/rachnakarIntro?${params.toString()}`
        );
        const data = await response.json();
        setFilteredAuthors(data);
      } catch (err) {
        console.error('Error fetching authors:', err);
      }
    };

    fetchAuthors();
  }, [selectedFilter, selectedType]);

  return (
    <div className="bg-pink-50 p-6 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-pink-600 mb-4">
        रचनाकार परिचय
      </h1>

      {/* Filters */}
      <div className="text-center mb-6">
        <p className="text-lg text-gray-700 mb-2 font-medium">
          श्रेणी अनुसार खोजें
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-4 py-1 rounded-full border ${
                selectedFilter === f
                  ? 'bg-pink-600 text-white'
                  : 'border-pink-400 text-pink-700'
              } text-sm font-medium`}
            >
              + {f}
            </button>
          ))}
        </div>
      </div>

      {/* Types */}
      <div className="text-center mb-6">
        <p className="text-lg font-medium text-gray-700 mb-2">
          रचनाकार प्रकार
        </p>
        <div className="flex justify-center gap-6 flex-wrap">
          {types.map((t) => (
            <button
              key={t.label}
              onClick={() => setSelectedType(t.label)}
              className={`flex items-center gap-1 text-sm px-3 py-1 rounded-md font-semibold ${
                selectedType === t.label
                  ? 'text-pink-600 border-b-2 border-pink-500'
                  : 'text-gray-700'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Author Cards */}
      {filteredAuthors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {filteredAuthors.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-xl shadow border border-pink-100 relative h-64 w-full flex flex-col overflow-hidden"
            >
              {/* Tag */}
              <div className="absolute top-2 right-2 bg-pink-100 text-pink-700 text-xs px-2 py-0.5 rounded-full font-semibold">
                {item.type}
              </div>

              {/* Title & Author */}
              <h2 className="text-lg font-bold text-pink-700 mb-1 truncate">
                {item.title}
              </h2>
              <p className="text-sm text-gray-600 font-medium mb-2 truncate">
                {item.author}
              </p>

              {/* Description */}
              <p className="text-gray-700 text-sm flex-1 overflow-hidden line-clamp-3">
                {item.description}
              </p>

              {/* Footer */}
              <div className="flex justify-between items-center mt-3 text-sm">
                <div className="flex gap-4 text-pink-600">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" /> {item.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" /> {item.views}
                  </span>
                </div>
                <a href="#" className="text-pink-600 font-semibold text-xs">
                  आगे पढ़ें
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-6">कोई रचनाकार नहीं मिला।</p>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4 mt-6">
        <button className="p-2 rounded-full bg-pink-200 hover:bg-pink-300 text-pink-700">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button className="p-2 rounded-full bg-pink-500 hover:bg-pink-600 text-white">
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AuthorIntro;
