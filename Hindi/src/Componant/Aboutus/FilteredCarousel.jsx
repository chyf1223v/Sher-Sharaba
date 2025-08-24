import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronRight, Book, Users, Heart, Eye } from "lucide-react";

// रचना options - aligned with backend schema
const rachnaTypes = ["कविता", "कहानी", "उपन्यास", "गीत"];
const rachnaCategories = ["काल अनुसार", "लिंग अनुसार", "प्रसिद्धि अनुसार", "विषय अनुसार", "स्वरूप अनुसार"];
const rachnaSubcategories = {
  "स्वरूप अनुसार": ["छंद", "मुक्तक", "दोहा", "ग़ज़ल", "छोटी कहानी", "लंबी कहानी"],
  "विषय अनुसार": ["प्रकृति", "प्रेम", "समाज", "देशभक्ति", "जीवन"],
  "लिंग अनुसार": ["पुरुष", "स्त्री", "ट्रांसजेंडर"],
  "काल अनुसार": ["प्राचीन", "मध्यकालीन", "आधुनिक", "समकालीन"],
  "प्रसिद्धि अनुसार": ["naye", "prashiddh", "suprashiddh", "legendary"]
};

// रचनाकार options - aligned with backend schema
const rachnakarTypes = ["कवि", "कहानिकार", "उपन्यासकार", "गीतकार"];
const rachnakarCategories = ["काल अनुसार", "लिंग अनुसार", "प्रसिद्धि अनुसार", "क्षेत्र अनुसार"];
const rachnakarSubcategories = {
  "काल अनुसार": ["प्राचीन", "मध्यकालीन", "आधुनिक", "समकालीन"],
  "लिंग अनुसार": ["male", "female", "other"],
  "प्रसिद्धि अनुसार": ["naye", "prashiddh", "suprashiddh", "legendary"],
  "क्षेत्र अनुसार": ["India", "Other"]
};

// Demo data for fallback
const demoData = [
  {
    title: "मधुशाला",
    author: "हरिवंश राय बच्चन",
    type: "कविता",
    description: "चलो जाने को घर से चलता है चलता...",
    likes: "4.2K",
    views: "12K",
    language: "hindi",
    varg: "prashiddh"
  },
  {
    title: "गोदान",
    author: "मुंशी प्रेमचंद",
    type: "उपन्यास",
    description: "होरी और उसकी जिंदगी की कहानी...",
    likes: "5.5K",
    views: "15K",
    language: "hindi",
    varg: "legendary"
  },
  {
    title: "छोटी सी कहानी",
    author: "सुधा भारद्वाज",
    type: "कहानी",
    description: "एक छोटी लड़की की साहसी यात्रा...",
    likes: "2.5K",
    views: "6K",
    language: "hindi",
    varg: "suprashiddh"
  },
  {
    title: "तुलसी के दोहे",
    author: "तुलसीदास",
    type: "कविता",
    description: "राम भक्ति में डूबे हुए अमर दोहे...",
    likes: "6.8K",
    views: "18K",
    language: "hindi",
    varg: "legendary"
  },
  {
    title: "कफन",
    author: "मुंशी प्रेमचंद",
    type: "कहानी",
    description: "गरीबी और मानवीयता की मार्मिक कहानी...",
    likes: "3.1K",
    views: "9K",
    language: "hindi",
    varg: "suprashiddh"
  },
  {
    title: "मैं नीर भरी दुख की बदली",
    author: "महादेवी वर्मा",
    type: "गीत",
    description: "प्रेम और विरह का अमर गीत...",
    likes: "4.7K",
    views: "14K",
    language: "hindi",
    varg: "prashiddh"
  }
];

const FlowchartFilter = () => {
  const handleClick = () => {
    // Navigate to literature website - replace with your navigation logic
    console.log('Navigating to literature website...');
  };

  // ✅ Both sections open by default
  const [rachnaOpen, setRachnaOpen] = useState(true); // Changed from false to true
  const [rachnaType, setRachnaType] = useState("");
  const [rachnaCategory, setRachnaCategory] = useState("");
  const [rachnaSubcategory, setRachnaSubcategory] = useState("");

  const [rachnakarOpen, setRachnakarOpen] = useState(true); // Changed from false to true
  const [rachnakarType, setRachnakarType] = useState("");
  const [rachnakarCategory, setRachnakarCategory] = useState("");
  const [rachnakarSubcategory, setRachnakarSubcategory] = useState("");

  const [filteredData, setFilteredData] = useState(demoData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Helper function to map UI categories to backend fields
  const mapCategoryToBackend = (category, subcategory, isRachnakar = false) => {
    const mapping = {
      "काल अनुसार": { field: "kal", value: subcategory },
      "लिंग अनुसार": { field: isRachnakar ? "authorGender" : "ling", value: subcategory },
      "प्रसिद्धि अनुसार": { field: "varg", value: subcategory },
      "विषय अनुसार": { field: "vishay", value: subcategory },
      "स्वरूप अनुसार": { field: "genre", value: subcategory },
      "क्षेत्र अनुसार": { field: "country", value: subcategory }
    };
    return mapping[category] || { field: "category", value: subcategory };
  };

  useEffect(() => {
    const fetchFilteredData = async () => {
      setLoading(true);
      setError("");
      
      try {
        const params = {
          language: "hindi",
        };

        // Priority to Rachnakar if selected
        if (rachnakarType) {
          params.type = rachnakarType;
          
          if (rachnakarCategory && rachnakarSubcategory) {
            const backendMapping = mapCategoryToBackend(rachnakarCategory, rachnakarSubcategory, true);
            params[backendMapping.field] = backendMapping.value;
          }
        } else if (rachnaType) {
          params.type = rachnaType;
          
          if (rachnaCategory && rachnaSubcategory) {
            const backendMapping = mapCategoryToBackend(rachnaCategory, rachnaSubcategory, false);
            params[backendMapping.field] = backendMapping.value;
          }
        }

        try {
          // Simulating API call - replace with your actual API endpoint
          const response = await fetch(`${import.meta.env.VITE_API_URL}/api/HindiFilters?${new URLSearchParams(params)}`);
          const data = await response.json();
          
          // For demo purposes, using client-side filtering
          let filtered = demoData;
          
          if (rachnakarType || rachnaType) {
            const selectedType = rachnakarType || rachnaType;
            filtered = filtered.filter(item => item.type === selectedType);
          }
          
          if (rachnakarSubcategory || rachnaSubcategory) {
            const selectedSubcategory = rachnakarSubcategory || rachnaSubcategory;
            const selectedCategory = rachnakarCategory || rachnaCategory;
            
            if (selectedCategory === "प्रसिद्धि अनुसार") {
              filtered = filtered.filter(item => item.varg === selectedSubcategory);
            }
          }
          
          setFilteredData(filtered);
          
        } catch (fetchError) {
          console.error("❌ Fetch error:", fetchError);
          // Fallback to demo data with client-side filtering
          let filtered = demoData;
          
          if (rachnakarType || rachnaType) {
            const selectedType = rachnakarType || rachnaType;
            filtered = filtered.filter(item => item.type === selectedType);
          }
          
          if (rachnakarSubcategory || rachnaSubcategory) {
            const selectedSubcategory = rachnakarSubcategory || rachnaSubcategory;
            const selectedCategory = rachnakarCategory || rachnaCategory;
            
            if (selectedCategory === "प्रसिद्धि अनुसार") {
              filtered = filtered.filter(item => item.varg === selectedSubcategory);
            }
          }
          
          setFilteredData(filtered);
        }
      } catch (error) {
        console.error("❌ Error fetching filtered stories:", error);
        setError("डेटा लोड करने में त्रुटि हुई");
        setFilteredData(demoData); // Fallback to demo data
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredData();
  }, [rachnaType, rachnaCategory, rachnaSubcategory, rachnakarType, rachnakarCategory, rachnakarSubcategory]);

  const FlowchartSection = ({ title, icon, isOpen, onToggle, children }) => (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-pink-200 overflow-hidden h-fit">
      <button
        onClick={onToggle}
        className="w-full p-6 flex items-center justify-between bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-600 hover:to-rose-600 transition-all duration-300"
      >
        <div className="flex items-center gap-3">
          {icon}
          <span className="text-xl font-bold">{title}</span>
        </div>
        {isOpen ? <ChevronDown className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
      </button>
      
      {/* ✅ Always show content when isOpen is true */}
      {isOpen && (
        <div className="p-6 space-y-6 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );

  const FilterLevel = ({ title, options, selected, onSelect, gradient }) => (
    <div className="space-y-3">
      <div className={`inline-block bg-gradient-to-r ${gradient} text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg`}>
        {title}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option === selected ? "" : option)}
            className={`px-4 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-md ${
              selected === option 
                ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-xl" 
                : "bg-white/80 text-pink-700 hover:bg-pink-100 border border-pink-200"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );

  const resetFilters = () => {
    setRachnaType("");
    setRachnaCategory("");
    setRachnaSubcategory("");
    setRachnakarType("");
    setRachnakarCategory("");
    setRachnakarSubcategory("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-8 py-4 shadow-2xl border border-pink-200">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              ✨ साहित्य खोज केंद्र ✨
            </h1>
            <p className="text-pink-500 mt-2 text-sm">रचना और रचनाकार की खोज करें</p>
          </div>
        </div>

        {/* Reset Button */}
        <div className="text-center mb-6">
          <button
            onClick={resetFilters}
            className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
          >
            🔄 फिल्टर रीसेट करें
          </button>
        </div>

        {/* Flowchart Filters - Row Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* रचना Section - Auto Open */}
          <FlowchartSection 
            title="📚 रचना"
            icon={<Book className="w-6 h-6" />}
            isOpen={rachnaOpen}
            onToggle={() => setRachnaOpen(!rachnaOpen)}
          >
            <FilterLevel
              title="📝 विधा चयन"
              options={rachnaTypes}
              selected={rachnaType}
              onSelect={(type) => {
                setRachnaType(type);
                setRachnaCategory("");
                setRachnaSubcategory("");
                // Clear rachnakar when rachna is selected
                setRachnakarType("");
                setRachnakarCategory("");
                setRachnakarSubcategory("");
              }}
              gradient="from-pink-500 to-rose-500"
            />
            
            {rachnaType && (
              <FilterLevel
                title="📊 वर्गीकरण"
                options={rachnaCategories}
                selected={rachnaCategory}
                onSelect={(cat) => {
                  setRachnaCategory(cat);
                  setRachnaSubcategory("");
                }}
                gradient="from-rose-500 to-pink-500"
              />
            )}
            
            {rachnaCategory && rachnaSubcategories[rachnaCategory] && (
              <FilterLevel
                title="🌸 स्वरूप चयन"
                options={rachnaSubcategories[rachnaCategory]}
                selected={rachnaSubcategory}
                onSelect={setRachnaSubcategory}
                gradient="from-pink-600 to-rose-600"
              />
            )}
          </FlowchartSection>

          {/* रचनाकार Section - Auto Open */}
          <FlowchartSection 
            title="👤 रचनाकार"
            icon={<Users className="w-6 h-6" />}
            isOpen={rachnakarOpen}
            onToggle={() => setRachnakarOpen(!rachnakarOpen)}
          >
            <FilterLevel
              title="✍️ रचनाकार प्रकार"
              options={rachnakarTypes}
              selected={rachnakarType}
              onSelect={(type) => {
                setRachnakarType(type);
                setRachnakarCategory("");
                setRachnakarSubcategory("");
                // Clear rachna when rachnakar is selected
                setRachnaType("");
                setRachnaCategory("");
                setRachnaSubcategory("");
              }}
              gradient="from-purple-500 to-pink-500"
            />
            
            {rachnakarType && (
              <FilterLevel
                title="📋 वर्गीकरण"
                options={rachnakarCategories}
                selected={rachnakarCategory}
                onSelect={(cat) => {
                  setRachnakarCategory(cat);
                  setRachnakarSubcategory("");
                }}
                gradient="from-pink-500 to-purple-500"
              />
            )}
            
            {rachnakarCategory && rachnakarSubcategories[rachnakarCategory] && (
              <FilterLevel
                title="🎯 विशेषता चयन"
                options={rachnakarSubcategories[rachnakarCategory]}
                selected={rachnakarSubcategory}
                onSelect={setRachnakarSubcategory}
                gradient="from-purple-600 to-pink-600"
              />
            )}
          </FlowchartSection>
        </div>

        {/* Loading/Error States */}
        {loading && (
          <div className="text-center mb-6">
            <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 shadow-lg border border-pink-200">
              <span className="text-pink-600 font-semibold">
                🔄 लोड हो रहा है...
              </span>
            </div>
          </div>
        )}

        {error && (
          <div className="text-center mb-6">
            <div className="inline-block bg-red-100 rounded-full px-6 py-2 shadow-lg border border-red-200">
              <span className="text-red-600 font-semibold">
                ❌ {error}
              </span>
            </div>
          </div>
        )}

        {/* Results Counter */}
        <div className="text-center mb-6">
          <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-6 py-2 shadow-lg border border-pink-200">
            <span className="text-pink-600 font-semibold">
              📖 मिली रचनाएं: {filteredData.length}
            </span>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-pink-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-pink-800 group-hover:text-pink-600 transition-colors">
                  {item.title && item.title.length > 50 ? item.title.substring(0, 50) + '...' : item.title}
                </h3>
                <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {item.type ? item.type.charAt(0) : 'R'}
                </div>
              </div>
              
              <p className="text-pink-600 italic mb-4 leading-relaxed">
                {item.description && item.description.length > 100 ? item.description.substring(0, 100) + '...' : item.description}
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-pink-700 font-medium">~ {item.author}</span>
                  <div className="flex gap-1">
                    <span className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs font-medium">
                      {item.type}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex gap-4 text-pink-600">
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" /> {item.likes || '0'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" /> {item.views || '0'}
                    </span>
                  </div>
                  <button 
                    className="text-pink-600 font-semibold hover:text-pink-700 transition-colors duration-200" 
                    onClick={handleClick}
                  >
                    आगे पढ़ें →
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {filteredData.length === 0 && !loading && (
            <div className="col-span-full text-center py-12">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-pink-200 max-w-md mx-auto">
                <div className="text-6xl mb-4">😔</div>
                <p className="text-pink-600 text-lg font-medium">
                  कोई रचना उपलब्ध नहीं है।
                </p>
                <p className="text-pink-500 text-sm mt-2">
                  कृपया अन्य विकल्प चुनें।
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom CSS for fade-in animation */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-in-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default FlowchartFilter;