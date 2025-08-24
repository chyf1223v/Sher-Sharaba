import React, { useState, useEffect } from "react";
import { Calendar, MapPin, Heart, Eye, User, BookOpen } from "lucide-react";

// रचनाकार options - aligned with backend schema
const rachnakarTypes = ["कवि", "लेखक", "उपन्यासकार", "गीतकार", "कहानीकार"];
const rachnakarCategories = ["काल अनुसार", "लिंग अनुसार", "प्रसिद्धि अनुसार", "विषय अनुसार", "क्षेत्र अनुसार"];
const rachnakarSubcategories = {
  "क्षेत्र अनुसार": ["काव्य", "गद्य", "नाटक", "निबंध", "आलोचना", "पत्रकारिता"],
  "विषय अनुसार": ["प्रकृति", "प्रेम", "समाज", "देशभक्ति", "जीवन", "धर्म"],
  "लिंग अनुसार": ["पुरुष", "स्त्री", "ट्रांसजेंडर"],
  "काल अनुसार": ["प्राचीन", "मध्यकालीन", "आधुनिक", "समकालीन"],
  "प्रसिद्धि अनुसार": ["नए", "प्रसिद्ध", "सुप्रसिद्ध", "महान"]
};

const HindiStoriesComponent = () => {
  // रचनाकार states
  const [rachnakarType, setRachnakarType] = useState("");
  const [rachnakarCategory, setRachnakarCategory] = useState("");
  const [rachnakarSubcategory, setRachnakarSubcategory] = useState("");
  const [selectedAlphabet, setSelectedAlphabet] = useState("");

  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [allData, setAllData] = useState([]); // Store all fetched data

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
      "लिंग अनुसार": { field: "authorGender", value: subcategory === "पुरुष" ? "male" : subcategory === "स्त्री" ? "female" : "other" },
      "प्रसिद्धि अनुसार": { field: "varg", value: subcategory === "नए" ? "naye" : subcategory === "प्रसिद्ध" ? "prashiddh" : subcategory === "सुप्रसिद्ध" ? "suprashiddh" : "legendary" },
      "विषय अनुसार": { field: "vishay", value: subcategory },
      "क्षेत्र अनुसार": { field: "genre", value: subcategory }
    };
    return mapping[category] || { field: "category", value: subcategory };
  };

  // Fetch data once on component mount
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/GetStoryData`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log("API Response:", result); // Debug log
        
        // Handle different response formats
        let dataArray = [];
        if (Array.isArray(result)) {
          dataArray = result;
        } else if (result.data && Array.isArray(result.data)) {
          dataArray = result.data;
        } else if (result.stories && Array.isArray(result.stories)) {
          dataArray = result.stories;
        } else if (typeof result === 'object' && result !== null) {
          // If it's a single object, wrap it in an array
          dataArray = [result];
        } else {
          throw new Error("Invalid data format received from API");
        }
        
        // Store all data for filtering
        setAllData(dataArray);
        setFilteredData(dataArray);
      } catch (error) {
        console.error("❌ Error fetching story data:", error);
        setError("डेटा लोड करने में त्रुटि हुई: " + error.message);
        // Set empty arrays on error to prevent map function errors
        setAllData([]);
        setFilteredData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Apply filters whenever filter criteria change
  useEffect(() => {
    if (!Array.isArray(allData) || allData.length === 0) {
      setFilteredData([]);
      return;
    }
    
    let filtered = [...allData];
    
    // Apply rachnakar type filter
    if (rachnakarType) {
      filtered = filtered.filter(item => 
        item.type === rachnakarType || 
        item.category === rachnakarType ||
        item.categoryType === "rachnakar"
      );
    }
    
    // Apply category filter
    if (rachnakarCategory && rachnakarSubcategory) {
      const backendMapping = mapCategoryToBackend(rachnakarCategory, rachnakarSubcategory);
      filtered = filtered.filter(item => {
        const fieldValue = item[backendMapping.field];
        return fieldValue && fieldValue.toLowerCase().includes(backendMapping.value.toLowerCase());
      });
    }
    
    // Apply alphabet filter
    if (selectedAlphabet) {
      filtered = filtered.filter(item => 
        (item.title && item.title.charAt(0) === selectedAlphabet) ||
        (item.author && item.author.charAt(0) === selectedAlphabet)
      );
    }
    
    setFilteredData(filtered);
  }, [rachnakarType, rachnakarCategory, rachnakarSubcategory, selectedAlphabet, allData]);

  const resetFilters = () => {
    setRachnakarType("");
    setRachnakarCategory("");
    setRachnakarSubcategory("");
    setSelectedAlphabet("");
  };

  // Helper function to get display value for author gender
  const getDisplayGender = (gender) => {
    const genderMap = {
      "male": "पुरुष",
      "female": "स्त्री", 
      "other": "अन्य"
    };
    return genderMap[gender] || gender;
  };

  // Helper function to get display value for varg
  const getDisplayVarg = (varg) => {
    const vargMap = {
      "naye": "नए",
      "prashiddh": "प्रसिद्ध",
      "suprashiddh": "सुप्रसिद्ध",
      "legendary": "महान"
    };
    return vargMap[varg] || varg;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">रचनाकारों की सूची</h1>
          <p className="text-gray-600 text-sm">
            हिंदी साहित्य के प्रमुख रचनाकार और उनकी रचनाएं। कुल रचनाएं: {Array.isArray(allData) ? allData.length : 0}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            <button className="py-4 px-2 border-b-2 border-red-500 text-red-600 font-medium">
              रचनाकारों की सूची
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Left Sidebar - Filters */}
          <div className="w-80 flex-shrink-0">
            {/* रचनाकारों की सूची */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
              <div className="bg-orange-100 px-4 py-3 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">रचनाकारों की सूची</h3>
              </div>
              <div className="p-4">
                <div className="space-y-1">
                  {rachnakarTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setRachnakarType(type === rachnakarType ? "" : type);
                        setRachnakarCategory("");
                        setRachnakarSubcategory("");
                      }}
                      className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                        rachnakarType === type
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
            {rachnakarType && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
                <div className="bg-orange-100 px-4 py-3 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">वर्गीकरण</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-1">
                    {rachnakarCategories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setRachnakarCategory(category === rachnakarCategory ? "" : category);
                          setRachnakarSubcategory("");
                        }}
                        className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                          rachnakarCategory === category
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
            {rachnakarCategory && rachnakarSubcategories[rachnakarCategory] && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4">
                <div className="bg-orange-100 px-4 py-3 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">विशेषता</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-1">
                    {rachnakarSubcategories[rachnakarCategory].map((subcategory) => (
                      <button
                        key={subcategory}
                        onClick={() => setRachnakarSubcategory(subcategory === rachnakarSubcategory ? "" : subcategory)}
                        className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                          rachnakarSubcategory === subcategory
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
              {Array.isArray(filteredData) && filteredData.length > 0 ? (
                filteredData.map((item, idx) => (
                  <div
                    key={item._id || idx}
                    className="flex items-start gap-4 p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                  >
                    {/* Avatar */}
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                      {item.title ? item.title.charAt(0) : (item.author ? item.author.charAt(0) : 'र')}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-blue-600 hover:text-blue-800 cursor-pointer mb-1">
                            {item.title || "शीर्षक नहीं मिला"}
                          </h3>
                          <p className="text-gray-600 text-sm mb-2 leading-relaxed">
                            रचनाकार: {item.author || "अज्ञात"}
                          </p>
                          <p className="text-gray-700 text-sm mb-3">
                            {item.description || "विवरण उपलब्ध नहीं है"}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" />
                              {item.type || "रचना"}
                            </span>
                            <span className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {getDisplayGender(item.authorGender)}
                            </span>
                            {item.varg && (
                              <span className="flex items-center gap-1">
                                <Heart className="w-4 h-4" />
                                {getDisplayVarg(item.varg)}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Right Side Info */}
                        <div className="text-right text-sm text-gray-500 ml-4">
                          <div className="flex items-center gap-1 mb-1">
                            <Calendar className="w-4 h-4" />
                            <span>{item.kal || item.period || "काल"}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{item.authorLocation || "स्थान"}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                !loading && !error && (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">😔</div>
                    <p className="text-gray-600 text-lg">कोई रचनाकार उपलब्ध नहीं है।</p>
                    <p className="text-gray-500 text-sm mt-2">कृपया अन्य विकल्प चुनें।</p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HindiStoriesComponent;