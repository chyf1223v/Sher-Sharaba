import React, { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";

function FeaturedAuthor() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const [finalAuthors, setFinalAuthors] = useState([]);
  const [getAuthors, setGetAuthors] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/getData`);
        const data = await response.json();
        console.log(data.stories);
        
        // Ensure stories exist in the response
        if (data && data.stories) {
          const authorsList = [...new Set(data.stories.map((story) => story.author))];
          console.log(authorsList);
          const filterAge = authorsList.filter((author) => author.age >= 18);
          console.log(filterAge);
          setGetAuthors(authorsList);
        }
      } catch (error) {
        console.error("Error fetching authors:", error);
      }
    };

    fetchAuthors();
  }, []);

  const filteredAuthors = getAuthors.filter(
    author => author.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedAuthors.includes(author)
  );

  const toggleAuthorSelection = (author) => {
    setSelectedAuthors(prev =>
      prev.includes(author) ? prev.filter(a => a !== author) : [...prev, author]
    );
  };

  const addAuthors = () => {
    setFinalAuthors(prev => [...new Set([...prev, ...selectedAuthors])]);
    setSelectedAuthors([]);
    setSearchTerm("");
  };

  const removeAuthor = (author) => {
    setFinalAuthors(prev => prev.filter(a => a !== author));
  };

  const handleSubmit = async () => {
    if (finalAuthors.length === 0) {
      console.log("No authors to submit!");
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/TopTenAuthor`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          authors: finalAuthors
        }),
      });

      const result = await response.json();
      console.log("Submission successful:", result);
      alert("Authors submitted successfully!");
      setFinalAuthors([]); // Clear after submission
    } catch (error) {
      console.error("Error submitting authors:", error);
      alert("Error submitting authors");
    }
  };

  return (
    <div className="container mx-auto mt-4 mb-5 px-4">
      <div className="bg-white shadow-lg border-0 rounded-lg">
        <div className="bg-blue-600 text-white text-center py-3 rounded-t-lg">
          <h2 className="text-2xl font-bold mb-0">Featured Authors</h2>
        </div>

        <div className="p-6">
          {/* Custom multi-select with search */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-2">Select Authors</label>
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="px-3 py-2 border border-gray-300 border-l-0 rounded-r-md bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <ChevronDown size={16} />
                </button>
              </div>

              {showDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg z-50">
                  <div className="max-h-48 overflow-y-auto">
                    {filteredAuthors.length > 0 ? (
                      filteredAuthors.map((author, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-2 cursor-pointer hover:bg-gray-100 transition-colors duration-200 border-b border-gray-100 last:border-b-0"
                          onClick={() => toggleAuthorSelection(author)}
                        >
                          {author}
                        </div>
                      ))
                    ) : (
                      <div className="px-3 py-3 text-center text-gray-500">
                        {searchTerm ? "No matching authors found" : "All authors already selected"}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {selectedAuthors.length > 0 && (
            <div className="mb-6">
              <p className="font-bold text-gray-700 mb-2">Selected:</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedAuthors.map((author, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded-full cursor-pointer hover:bg-blue-700 transition-colors"
                    onClick={() => toggleAuthorSelection(author)}
                  >
                    {author} <X size={14} className="ml-1" />
                  </span>
                ))}
              </div>
              <div>
                <button
                  onClick={addAuthors}
                  disabled={selectedAuthors.length === 0}
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Add to Final List
                </button>
              </div>
            </div>
          )}

          <hr className="my-6 border-gray-300" />

          <h4 className="text-xl font-semibold text-gray-800 mb-4">Final Authors List</h4>
          {finalAuthors.length > 0 ? (
            <div className="space-y-2">
              {finalAuthors.map((author, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg"
                >
                  <span className="text-gray-800">{author}</span>
                  <button
                    onClick={() => removeAuthor(author)}
                    className="px-2 py-1 text-red-600 border border-red-300 rounded hover:bg-red-50 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No authors added yet.</p>
          )}

          {finalAuthors.length > 0 && (
            <div className="mt-6 text-center">
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-blue-600 text-white text-lg rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Submit Featured Authors
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FeaturedAuthor;