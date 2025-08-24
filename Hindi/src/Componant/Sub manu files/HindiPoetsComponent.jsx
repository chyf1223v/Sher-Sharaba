import React, { useState, useEffect } from "react";
import { Calendar, MapPin, Heart, Eye } from "lucide-react";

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

// Navigation tabs configuration
const navigationTabs = [
  { id: "all", label: "सभी कवि", kal: null },
  { id: "modern", label: "आधुनिक काल", kal: "आधुनिक" },
  { id: "reeti", label: "रीतिकाल", kal: "रीतिकाल" },
  { id: "bhakti", label: "भक्तिकाल", kal: "भक्तिकाल" },
  { id: "adi", label: "आदिकाल", kal: "आदिकाल" }
];

const RachnaFilter = () => {
  // Navigation state
  const [activeTab, setActiveTab] = useState("reeti");
  
  // रचना states
  const [rachnaType, setRachnaType] = useState("");
  const [rachnaCategory, setRachnaCategory] = useState("");
  const [rachnaSubcategory, setRachnaSubcategory] = useState("");
  const [selectedAlphabet, setSelectedAlphabet] = useState("");

  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Hindi alphabets for filter
  const hindiAlphabets = [
    "अ", "आ", "इ", "उ", "ए", 
    "ओ", "क", "ख", "ग", "घ", "च",
    "छ", "ज", "झ", "ट", "ठ", "ड", 
    "ढ", "त", "थ", "द", "ध", "न",
    "प", "फ", "ब", "भ", "म", "य", 
    "र", "ल", "व", "श", "ष", "स", "ह"
  ];

  // Helper function to map UI categories to backend fields
  const mapCategoryToBackend = (category, subcategory) => {
    const mapping = {
      "काल अनुसार": { field: "kal", value: subcategory },
      "लिंग अनुसार": { field: "ling", value: subcategory },
      "प्रसिद्धि अनुसार": { field: "varg", value: subcategory },
      "विषय अनुसार": { field: "vishay", value: subcategory },
      "स्वरूप अनुसार": { field: "genre", value: subcategory }
    };
    return mapping[category] || { field: "category", value: subcategory };
  };

  // Get current active tab details
  const getCurrentTab = () => {
    return navigationTabs.find(tab => tab.id === activeTab);
  };

  // Handle tab change
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    // Reset other filters when changing tabs
    setRachnaType("");
    setRachnaCategory("");
    setRachnaSubcategory("");
    setSelectedAlphabet("");
  };

  useEffect(() => {
    const fetchFilteredData = async () => {
      setLoading(true);
      setError("");
      
      try {
        const params = {
          language: "hindi",
        };

        // Apply tab-based काल filter
        const currentTab = getCurrentTab();
        if (currentTab && currentTab.kal) {
          params.kal = currentTab.kal;
        }

        if (rachnaType) {
          params.type = rachnaType;
          
          if (rachnaCategory && rachnaSubcategory) {
            const backendMapping = mapCategoryToBackend(rachnaCategory, rachnaSubcategory);
            // Don't override काल if it's already set by tab
            if (backendMapping.field !== "kal" || !currentTab?.kal) {
              params[backendMapping.field] = backendMapping.value;
            }
          }
        }

        console.log("🔍 Sending params:", params);
        
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/HindiFilters?${new URLSearchParams(params)}`);
        const data = await response.json();
        
        if (data && data.length > 0) {
          let filtered = data;
          
          // Apply alphabet filter
          if (selectedAlphabet) {
            filtered = filtered.filter(item => 
              item.title && item.title.charAt(0) === selectedAlphabet
            );
          }
          
          setFilteredData(filtered);
        } else {
          setFilteredData([]);
        }
      } catch (error) {
        console.error("❌ Error fetching filtered stories:", error);
        setError("डेटा लोड करने में त्रुटि हुई");
        setFilteredData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredData();
  }, [activeTab, rachnaType, rachnaCategory, rachnaSubcategory, selectedAlphabet]);

  const resetFilters = () => {
    setRachnaType("");
    setRachnaCategory("");
    setRachnaSubcategory("");
    setSelectedAlphabet("");
    // Don't reset the active tab
  };

  // Get page title and description based on active tab
  const getPageContent = () => {
    const currentTab = getCurrentTab();
    switch (activeTab) {
      case "all":
        return {
          title: "सभी कवि",
          description: "हिंदी साहित्य के सभी कालों के प्रमुख कवि और उनकी रचनाएं। यहाँ आपको आदिकाल से लेकर समकालीन तक के सभी महान कवियों की रचनाओं का संकलन मिलेगा।"
        };
      case "modern":
        return {
          title: "आधुनिक काल",
          description: "1850 ई. से आज तक के समय को हिंदी साहित्य का आधुनिक काल कहा जाता है। इस काल में गद्य का विकास हुआ और कविता में नई भावनाओं का समावेश हुआ।"
        };
      case "reeti":
        return {
          title: "रीतिकाल",
          description: "काव्यशास्त्र की विशेष परंपरा का अनुसरण करने के कारण 1643 ई. से 1843 ई. के समय को साहित्य का रीतिकाल कहा गया है। छोर प्रभाव काल के अतिरिक्त इस दीर में भक्ति प्रेम, वीरता और नैतिकता कथित लिखी गई।"
        };
      case "bhakti":
        return {
          title: "भक्तिकाल",
          description: "1375 ई. से 1700 ई. तक के समय को हिंदी साहित्य का भक्तिकाल कहा जाता है। इस काल में धार्मिक भावना प्रधान काव्य की रचना हुई और निर्गुण तथा सगुण दोनों धाराओं का विकास हुआ।"
        };
      case "adi":
        return {
          title: "आदिकाल",
          description: "1050 ई. से 1375 ई. तक के समय को हिंदी साहित्य का आदिकाल कहा जाता है। इस काल में वीरगाथा प्रधान काव्य की रचना हुई और हिंदी साहित्य की नींव रखी गई।"
        };
      default:
        return {
          title: "हिंदी साहित्य",
          description: "हिंदी साहित्य का व्यापक संकलन"
        };
    }
  };

  const pageContent = getPageContent();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{pageContent.title}</h1>
          <p className="text-gray-600 text-sm">
            {pageContent.description}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {navigationTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`py-4 px-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-red-500 text-red-600 font-medium"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Left Sidebar - Filters */}
          <div className="w-80 flex-shrink-0">
            {/* कवियों की सूची */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
              <div className="bg-orange-100 px-4 py-3 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">कवियों की सूची</h3>
              </div>
              <div className="p-4">
                <div className="space-y-1">
                  {rachnaTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setRachnaType(type === rachnaType ? "" : type);
                        setRachnaCategory("");
                        setRachnaSubcategory("");
                      }}
                      className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                        rachnaType === type
                          ? "bg-orange-100 text-orange-700"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter by Categories */}
            {rachnaType && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
                <div className="bg-orange-100 px-4 py-3 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">वर्गीकरण</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-1">
                    {rachnaCategories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setRachnaCategory(category === rachnaCategory ? "" : category);
                          setRachnaSubcategory("");
                        }}
                        className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                          rachnaCategory === category
                            ? "bg-orange-100 text-orange-700"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Filter by Subcategories */}
            {rachnaCategory && rachnaSubcategories[rachnaCategory] && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
                <div className="bg-orange-100 px-4 py-3 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">विशेषता</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-1">
                    {rachnaSubcategories[rachnaCategory].map((subcategory) => (
                      <button
                        key={subcategory}
                        onClick={() => setRachnaSubcategory(subcategory === rachnaSubcategory ? "" : subcategory)}
                        className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                          rachnaSubcategory === subcategory
                            ? "bg-orange-100 text-orange-700"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {subcategory}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* अक्षर के अनुसार */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-orange-100 px-4 py-3 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">अक्षर के अनुसार</h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-5 gap-2">
                  {hindiAlphabets.map((letter) => (
                    <button
                      key={letter}
                      onClick={() => setSelectedAlphabet(letter === selectedAlphabet ? "" : letter)}
                      className={`w-10 h-10 rounded border transition-colors ${
                        selectedAlphabet === letter
                          ? "bg-orange-500 text-white border-orange-500"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {letter}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={resetFilters}
              className="w-full mt-4 bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
            >
              🔄 फिल्टर रीसेट करें
            </button>
          </div>

          {/* Right Content Area */}
          <div className="flex-1">
            {/* Active Tab Indicator */}
            <div className="mb-4 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
              <div className="flex items-center">
                <span className="text-blue-800 font-medium">सक्रिय विभाग: {pageContent.title}</span>
                {getCurrentTab()?.kal && (
                  <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    काल: {getCurrentTab().kal}
                  </span>
                )}
              </div>
            </div>

            {/* Loading/Error States */}
            {loading && (
              <div className="text-center py-8">
                <div className="text-gray-600">🔄 लोड हो रहा है...</div>
              </div>
            )}

            {error && (
              <div className="text-center py-8">
                <div className="text-red-600">❌ {error}</div>
              </div>
            )}

            {/* Results */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {filteredData.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                >
                  {/* Avatar */}
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                    {item.title ? item.title.charAt(0) : 'र'}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-blue-600 hover:text-blue-800 cursor-pointer mb-1">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-2 leading-relaxed">
                          {item.author}
                        </p>
                        <p className="text-gray-700 text-sm mb-3">
                          {item.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            {item.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {item.views}
                          </span>
                        </div>
                      </div>
                      
                      {/* Right Side Info */}
                      <div className="text-right text-sm text-gray-500 ml-4">
                        <div className="flex items-center gap-1 mb-1">
                          <Calendar className="w-4 h-4" />
                          <span>{item.year}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredData.length === 0 && !loading && !error && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">😔</div>
                  <p className="text-gray-600 text-lg">कोई रचना उपलब्ध नहीं है।</p>
                  <p className="text-gray-500 text-sm mt-2">कृपया अन्य विकल्प चुनें।</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RachnaFilter;