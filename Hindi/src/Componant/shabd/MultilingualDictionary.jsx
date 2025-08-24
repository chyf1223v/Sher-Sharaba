import React, { useState } from "react";

// Sample demo data
const wordData = [
  {
    word: "Prem",
    language: "Hindi",
    meanings: {
      Hindi: "प्रेम - एक गहरी भावना जो दो व्यक्तियों के बीच होती है",
      English: "Love - A deep affection between two individuals",
      Hinglish: "Love - Do logon ke beech gehri bhavna",
      Urdu: "محبت - دو افراد کے درمیان گہری محبت",
    },
    details: {
      source: "Sanskrit",
      inventor: "Unknown",
      author: "N/A",
      age: "Ancient",
      commonSource: "Vedic literature",
      references: "Books: Ramayana, Mahabharata, Gita",
    },
  },
  {
    word: "Anand",
    language: "Hindi",
    meanings: {
      Hindi: "आनंद - खुशी या प्रसन्नता की स्थिति",
      English: "Bliss - A state of happiness or joy",
      Hinglish: "Happiness - Khushi ya prasannata ki sthiti",
      Urdu: "خوشی - مسرت یا شادمانی کی حالت",
    },
    details: {
      source: "Sanskrit",
      inventor: "Unknown",
      author: "N/A",
      age: "Ancient",
      commonSource: "Buddhist texts",
      references: "Books: Upanishads, Buddhist sutras",
    },
  },
  {
    word: "Jugaad",
    language: "Hinglish",
    meanings: {
      Hindi: "जुगाड़ - कम संसाधनों से समस्याओं का नवीन समाधान",
      English: "Frugal innovation - Innovative fix using limited resources",
      Hinglish: "Hack - Kam resources se innovative solution nikalna",
      Urdu: "جگاڑ - محدود وسائل سے مسائل کا نیا حل",
    },
    details: {
      source: "Hindi/Punjabi",
      inventor: "Colloquial origin",
      author: "N/A",
      age: "Modern (20th century)",
      commonSource: "Indian entrepreneurial culture",
      references: "Stories: Startups, jugaad innovation",
    },
  },
];

// Available language tabs
const languageTabs = ["All", "Hindi", "English", "Hinglish", "Urdu"];

const MultilingualDictionary = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Filtered words based on tab and search
  const filteredWords = wordData.filter((item) => {
    const searchMatch =
      item.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      Object.values(item.meanings)
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const tabMatch = activeTab === "All" || item.language === activeTab;

    return searchMatch && tabMatch;
  });

  return (
    <section className="bg-pink-50 min-h-screen px-4 md:px-12 py-10">
      <div className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-rose-700">Multilingual Dictionary</h1>
        <p className="text-sm text-gray-600 italic mt-1">
          Discover words in Hindi, English, Hinglish & Urdu
        </p>
      </div>

      {/* Search */}
      <div className="max-w-xl mx-auto mb-4">
        <input
          type="text"
          placeholder="Search for words..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-rose-400 focus:ring-2"
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {languageTabs.map((lang) => (
          <button
            key={lang}
            className={`px-4 py-1 rounded-full text-sm font-medium border ${
              activeTab === lang
                ? "bg-rose-600 text-white"
                : "bg-white text-gray-700 border-gray-300"
            } transition`}
            onClick={() => setActiveTab(lang)}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredWords.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-4 border-t-4 border-rose-300">
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-bold text-rose-700">{item.word}</h2>
              <span className="text-xs bg-pink-200 text-rose-800 px-3 py-1 rounded-full">
                {item.language}
              </span>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              {Object.entries(item.meanings).map(([lang, meaning], idx) => (
                <div key={idx}>
                  <span className="font-semibold text-rose-600">• {lang}</span>
                  <p className="ml-2 text-gray-800">{meaning}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 text-xs text-gray-700 bg-pink-50 p-3 rounded-md">
              <p><strong>Source:</strong> {item.details.source}</p>
              <p><strong>Inventor:</strong> {item.details.inventor}</p>
              <p><strong>Author:</strong> {item.details.author}</p>
              <p><strong>Age:</strong> {item.details.age}</p>
              <p><strong>Common Source:</strong> {item.details.commonSource}</p>
              <p className="text-[11px] text-rose-600 font-semibold mt-2">
                {item.details.references}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredWords.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No matching words found.</p>
      )}
    </section>
  );
};

export default MultilingualDictionary;
