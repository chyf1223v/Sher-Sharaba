import React, { useEffect, useState } from "react";

const FeaturedAuthor = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const [finalAuthors, setFinalAuthors] = useState([]);
  const [getAuthors, setGetAuthors] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    // Mock data for demonstration - replace with your axios call
    const mockAuthors = [
      "J.K. Rowling", "Stephen King", "Agatha Christie", "George Orwell",
      "Jane Austen", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald",
      "Harper Lee", "Maya Angelou", "Toni Morrison", "Charles Dickens"
    ];
    setGetAuthors(mockAuthors);
    
    // Your original axios code would be:
    const fetchAuthors = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/getData`);
        const authorsList = [...new Set(data.stories.map((story) => story.author))];
        setGetAuthors(authorsList);
      } catch (error) {
        console.error("Error fetching authors:", error);
      }
    };
    fetchAuthors();
  }, []);

  const filteredAuthors = getAuthors.filter(author => 
    author.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !selectedAuthors.includes(author)
  );

  const toggleAuthorSelection = (author) => {
    if (selectedAuthors.includes(author)) {
      setSelectedAuthors(selectedAuthors.filter(a => a !== author));
    } else {
      setSelectedAuthors([...selectedAuthors, author]);
    }
  };

  const addAuthors = () => {
    setFinalAuthors((prev) => [...prev, ...selectedAuthors.filter((author) => !prev.includes(author))]);
    setSelectedAuthors([]);
    setSearchTerm("");
  };

  const removeAuthor = (author) => {
    setFinalAuthors(finalAuthors.filter(a => a !== author));
  };

  const handleSubmit = async () => {
    // Mock submission for demonstration - replace with your axios call
    console.log("Submitting authors:", finalAuthors);
    alert(`Submitted ${finalAuthors.length} authors successfully!`);
    
    // Your original axios code would be:
    try {
      await axios.post(`h${import.meta.env.VITE_API_URL}/api/ListAuther`, { authors: finalAuthors });
      console.log(finalAuthors);
    } catch (error) {
      console.log("Error submitting authors", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 mb-12 px-4">
      <div className="bg-white rounded-lg shadow-2xl border-0 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white text-center py-6">
          <h2 className="text-2xl font-bold mb-0">Featured Authors</h2>
        </div>
        
        <div className="p-8">
          {/* Search Input */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Select Authors
            </label>
            <div className="relative">
              <div className="flex">
                <input
                  type="text"
                  placeholder="Search authors..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowDropdown(true);
                  }}
                  onClick={() => setShowDropdown(true)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button 
                  type="button"
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="px-3 py-2 border border-l-0 border-gray-300 rounded-r-md bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              
              {/* Dropdown */}
              {showDropdown && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  <div className="max-h-48 overflow-y-auto">
                    {filteredAuthors.length > 0 ? (
                      filteredAuthors.map((author, idx) => (
                        <div 
                          key={idx}
                          className="px-4 py-2 cursor-pointer transition-colors duration-200 hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                          onClick={() => toggleAuthorSelection(author)}
                        >
                          {author}
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-6 text-center text-gray-500">
                        {searchTerm ? "No matching authors found" : "All authors already selected"}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Selected Authors */}
          {selectedAuthors.length > 0 && (
            <div className="mb-8">
              <p className="font-bold text-gray-700 mb-3">Selected:</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedAuthors.map((author, idx) => (
                  <span 
                    key={idx} 
                    className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded-full"
                  >
                    {author}
                    <button 
                      type="button"
                      className="ml-2 text-white hover:text-gray-200 focus:outline-none"
                      onClick={() => toggleAuthorSelection(author)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <button 
                type="button"
                onClick={addAuthors}
                disabled={selectedAuthors.length === 0}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Add to Final List
              </button>
            </div>
          )}

          <hr className="my-8 border-gray-200" />

          {/* Final Authors List */}
          <div>
            <h4 className="flex items-center text-xl font-bold text-gray-800 mb-6">
              <svg className="w-6 h-6 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Final Authors List
            </h4>
            
            {finalAuthors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {finalAuthors.map((author, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all duration-200">
                    <div className="p-4 flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-3">
                          {author.charAt(0).toUpperCase()}
                        </div>
                        <div className="font-medium text-gray-800">{author}</div>
                      </div>
                      <button 
                        type="button"
                        onClick={() => removeAuthor(author)}
                        className="w-8 h-8 rounded-full border border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                        title="Remove author"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 bg-gray-50 rounded-lg border-0">
                <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                <p className="text-gray-500 mb-0">No authors added to the final list yet</p>
              </div>
            )}
          </div>

          {/* Submit Button */}
          {finalAuthors.length > 0 && (
            <div className="mt-8 text-center">
              <button 
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-medium text-lg rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
                Submit Featured Authors
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeaturedAuthor;