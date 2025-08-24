import React, { useEffect, useState } from "react";
import axios from "axios";

function YoungAuthors() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const [finalAuthors, setFinalAuthors] = useState([]);
  const [getAuthors, setGetAuthors] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/getData`);

        if (data && data.stories) {
          const youngAuthors = data.stories
            .filter((story) => story.authorAge < 40)
            .map((story) => story.author);

          const uniqueAuthors = [...new Set(youngAuthors)];
          setGetAuthors(uniqueAuthors);
        }
      } catch (error) {
        console.error("Error fetching authors:", error);
      }
    };

    fetchAuthors();
  }, []);

  const filteredAuthors = getAuthors.filter(
    (author) =>
      author.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedAuthors.includes(author)
  );

  const toggleAuthorSelection = (author) => {
    setSelectedAuthors((prev) =>
      prev.includes(author) ? prev.filter((a) => a !== author) : [...prev, author]
    );
  };

  const addAuthors = () => {
    setFinalAuthors((prev) => [...new Set([...prev, ...selectedAuthors])]);
    setSelectedAuthors([]);
    setSearchTerm("");
  };

  const removeAuthor = (author) => {
    setFinalAuthors((prev) => prev.filter((a) => a !== author));
  };

  const handleSubmit = async () => {
    if (finalAuthors.length === 0) return;

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/`, {
        authors: finalAuthors,
      });

      alert("Authors submitted successfully!");
      setFinalAuthors([]);
    } catch (error) {
      alert("Error submitting authors");
      console.error("Submission error:", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-lg">
        <div className="bg-blue-600 text-white text-center py-4 rounded-t-lg">
          <h2 className="text-2xl font-semibold">Young Authors (Under 30)</h2>
        </div>

        <div className="p-6">
          {/* Search Section */}
          <div className="mb-6">
            <label className="block font-semibold mb-2">Select Young Authors</label>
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
                  className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none"
                />
                <button
                  type="button"
                  className="px-4 bg-gray-200 border border-gray-300 rounded-r-md"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  ▼
                </button>
              </div>

              {/* Dropdown */}
              {showDropdown && (
                <div className="absolute w-full bg-white shadow-md border rounded mt-1 max-h-56 overflow-y-auto z-10">
                  {filteredAuthors.length > 0 ? (
                    filteredAuthors.map((author, idx) => (
                      <div
                        key={idx}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer border-b text-sm"
                        onClick={() => toggleAuthorSelection(author)}
                      >
                        {author}
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-center text-gray-400 text-sm">
                      {searchTerm
                        ? "No matching authors found"
                        : "All authors already selected"}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Selected Authors */}
          {selectedAuthors.length > 0 && (
            <div className="mb-6">
              <p className="font-semibold mb-2">Selected:</p>
              <div className="flex flex-wrap gap-2">
                {selectedAuthors.map((author, idx) => (
                  <span
                    key={idx}
                    onClick={() => toggleAuthorSelection(author)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm cursor-pointer"
                  >
                    {author} ×
                  </span>
                ))}
              </div>
              <div className="mt-4">
                <button
                  onClick={addAuthors}
                  disabled={selectedAuthors.length === 0}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm rounded disabled:opacity-50"
                >
                  Add to Final List
                </button>
              </div>
            </div>
          )}

          <hr className="my-6" />

          {/* Final Authors List */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Final Authors List</h4>
            {finalAuthors.length > 0 ? (
              <ul className="space-y-2">
                {finalAuthors.map((author, idx) => (
                  <li
                    key={idx}
                    className="flex justify-between items-center bg-gray-50 border px-4 py-2 rounded"
                  >
                    <span>{author}</span>
                    <button
                      onClick={() => removeAuthor(author)}
                      className="text-red-500 hover:text-red-700 text-lg"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">No authors added yet.</p>
            )}
          </div>

          {/* Submit Button */}
          {finalAuthors.length > 0 && (
            <div className="text-center mt-6">
              <button
                onClick={handleSubmit}
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-6 py-3 rounded"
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

export default YoungAuthors;
