import React, { useEffect, useState } from "react";
import {
  FaBook,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaGlobe,
  FaLanguage,
  FaTags,
  FaClock,
  FaBookOpen,
  FaStar,
  FaAward,
  FaInfoCircle,
  FaVenusMars,
  FaTimes
} from 'react-icons/fa';

const StoryList = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/GetStoryData`);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        setStories(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  const handleShowDetails = (story) => {
    setSelectedStory(story);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setActiveTab('details');
  };

  const getStatusBadge = (status) => {
    let classes;
    switch (status?.toLowerCase()) {
      case 'published':
        classes = 'bg-green-100 text-green-800';
        break;
      case 'draft':
        classes = 'bg-yellow-100 text-yellow-800';
        break;
      case 'review':
        classes = 'bg-blue-100 text-blue-800';
        break;
      case 'rejected':
        classes = 'bg-red-100 text-red-800';
        break;
      default:
        classes = 'bg-gray-100 text-gray-800';
    }
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${classes}`}>
        {status}
      </span>
    );
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return "Invalid date";
    }
  };

  const truncateText = (text, length = 100) => {
    if (!text) return "";
    return text.length > length ? text.substring(0, length) + "..." : text;
  };

  return (
    <div className="container mx-auto px-4">
      <div className="bg-white rounded-lg shadow-sm border-0 mb-6">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold flex items-center">
              <FaBook className="mr-2" /> All Stories
            </h3>
            <button className="flex items-center px-4 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50 transition-colors">
              <FaInfoCircle className="mr-1" /> Filter Stories
            </button>
          </div>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <p className="mt-4 text-gray-500">Loading stories, please wait...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-center">
              <FaInfoCircle className="mr-2 text-red-500" size={20} />
              <div className="text-red-700">Error: {error}</div>
            </div>
          ) : stories.length === 0 ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 flex items-center">
              <FaInfoCircle className="mr-2 text-yellow-500" size={20} />
              <div className="text-yellow-700">No stories found.</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((story) => (
                <div key={story._id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="relative">
                    <img
                      src={`${import.meta.env.VITE_API_URL}/Uploads/media/${story.coverImage}`}
                      alt={story.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-2 right-2">
                      {getStatusBadge(story.status)}
                    </div>
                  </div>
                  
                  <div className="p-4 flex-grow">
                    <h5 className="text-lg font-medium mb-2">{story.title}</h5>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <FaUser className="text-gray-400 mr-1" size={14} />
                        <small className="text-gray-500">{story.author}</small>
                      </div>
                      <div className="flex items-center group relative">
                        <FaCalendarAlt className="text-gray-400 mr-1" size={14} />
                        <small className="text-gray-500">
                          {new Date(story.publicationDate).getFullYear()}
                        </small>
                        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {formatDate(story.publicationDate)}
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {truncateText(story.description, 120)}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700">
                        <FaGlobe size={12} className="mr-1" />
                        {story.country}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700">
                        <FaLanguage size={12} className="mr-1" />
                        {story.language}
                      </span>
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-gray-100 text-gray-700">
                        <FaTags size={12} className="mr-1" />
                        {story.genre}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-4 pt-0">
                    <button 
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
                      onClick={() => handleShowDetails(story)}
                    >
                      View Full Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Story Details Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {selectedStory && (
              <>
                <div className="flex justify-between items-center p-6 bg-gray-50 border-b">
                  <h2 className="text-xl font-semibold">{selectedStory.title}</h2>
                  <button
                    onClick={handleCloseModal}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <FaTimes size={20} />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="mb-6">
                    <img 
                      src={`${import.meta.env.VITE_API_URL}/uploads/media/${selectedStory.coverImage}`}
                      alt="Cover"
                      className="w-full mb-4 rounded-lg max-h-64 object-contain"
                    />
                    <h6 className="font-semibold mb-2">Description</h6>
                    <p className="text-gray-600">{selectedStory.description}</p>
                  </div>
                  
                  <div>
                    <div className="border-b border-gray-200 mb-4">
                      <nav className="flex space-x-8">
                        <button
                          onClick={() => setActiveTab('details')}
                          className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                            activeTab === 'details'
                              ? 'border-blue-500 text-blue-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <FaInfoCircle className="mr-1" /> Story Details
                        </button>
                        <button
                          onClick={() => setActiveTab('author')}
                          className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                            activeTab === 'author'
                              ? 'border-blue-500 text-blue-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <FaUser className="mr-1" /> Author Info
                        </button>
                        <button
                          onClick={() => setActiveTab('publishing')}
                          className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                            activeTab === 'publishing'
                              ? 'border-blue-500 text-blue-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <FaBookOpen className="mr-1" /> Publishing Info
                        </button>
                      </nav>
                    </div>
                    
                    <div className="p-2">
                      {activeTab === 'details' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaLanguage size={16} className="mr-2 text-blue-500" />
                              <strong>Language:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.language}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaStar size={16} className="mr-2 text-blue-500" />
                              <strong>Type:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.type}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaAward size={16} className="mr-2 text-blue-500" />
                              <strong>Genre:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.genre}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaClock size={16} className="mr-2 text-blue-500" />
                              <strong>Period:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.period}</p>
                          </div>
                          <div className="mb-4 md:col-span-2">
                            <div className="flex items-center mb-2">
                              <FaBook size={16} className="mr-2 text-blue-500" />
                              <strong>Script:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.script}</p>
                          </div>
                          {selectedStory.reference && (
                            <div className="mb-4 md:col-span-2">
                              <div className="flex items-center mb-2">
                                <FaInfoCircle size={16} className="mr-2 text-blue-500" />
                                <strong>Reference:</strong>
                              </div>
                              <p className="text-gray-600 ml-6">{selectedStory.reference}</p>
                            </div>
                          )}
                        </div>
                      )}
                      
                      {activeTab === 'author' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="mb-4 md:col-span-2">
                            <div className="flex items-center mb-2">
                              <FaUser size={16} className="mr-2 text-blue-500" />
                              <strong>Author:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.author}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaVenusMars size={16} className="mr-2 text-blue-500" />
                              <strong>Gender:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.authorGender}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaClock size={16} className="mr-2 text-blue-500" />
                              <strong>Age:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.authorAge}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaMapMarkerAlt size={16} className="mr-2 text-blue-500" />
                              <strong>Location:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.authorLocation}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaGlobe size={16} className="mr-2 text-blue-500" />
                              <strong>Country:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.country}</p>
                          </div>
                        </div>
                      )}
                      
                      {activeTab === 'publishing' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="mb-4 md:col-span-2">
                            <div className="flex items-center mb-2">
                              <FaBookOpen size={16} className="mr-2 text-blue-500" />
                              <strong>Publisher:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{selectedStory.publisherName}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaCalendarAlt size={16} className="mr-2 text-blue-500" />
                              <strong>Publication Date:</strong>
                            </div>
                            <p className="text-gray-600 ml-6">{formatDate(selectedStory.publicationDate)}</p>
                          </div>
                          <div className="mb-4">
                            <div className="flex items-center mb-2">
                              <FaInfoCircle size={16} className="mr-2 text-blue-500" />
                              <strong>Status:</strong>
                            </div>
                            <div className="ml-6">{getStatusBadge(selectedStory.status)}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 p-6 bg-gray-50 border-t">
                  <button
                    onClick={handleCloseModal}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                  <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors">
                    Read Story
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StoryList;