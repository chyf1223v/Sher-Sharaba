import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  List, 
  Grid3X3,
  Eye,
  FolderPlus,
  Upload,
  ArrowLeft,
  File,
  Folder,
  Image,
  Video,
  FileText,
  X,
  Download,
  Trash2
} from 'lucide-react';

// const API_URL = `http://localhost:3000/api/media`;

const DEFAULT_FOLDERS = ["magazine", "article", "writers"];

// Helper function to determine file type
const getFileType = (filename) => {
  const ext = filename.split('.').pop().toLowerCase();
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
  const videoExtensions = ['mp4', 'avi', 'mov', 'mkv', 'webm'];
  
  if (imageExtensions.includes(ext)) return 'image';
  if (videoExtensions.includes(ext)) return 'video';
  return 'other';
};

// Helper function to get file icon
const getFileIcon = (filename, isDirectory = false) => {
  if (isDirectory) return <Folder className="w-5 h-5 text-blue-500" />;
  
  const fileType = getFileType(filename);
  
  switch (fileType) {
    case 'image':
      return <Image className="w-5 h-5 text-green-500" />;
    case 'video':
      return <Video className="w-5 h-5 text-purple-500" />;
    default:
      return <FileText className="w-5 h-5 text-gray-500" />;
  }
};

const Media = () => {
  const [currentFolder, setCurrentFolder] = useState(""); 
  const [folders, setFolders] = useState([]); 
  const [newFolder, setNewFolder] = useState(""); 
  const [selectedFile, setSelectedFile] = useState(null); 
  const [loading, setLoading] = useState(false); 
  const [message, setMessage] = useState({ text: "", type: "" }); 
  const [viewMode, setViewMode] = useState('grid'); // 'list' or 'grid'
  
  // Preview modal states
  const [previewFile, setPreviewFile] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Helper to show temporary messages
  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 5000);
  };

  // Fetch folder contents
  const fetchFolders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/list`, { 
        params: { folder: currentFolder } 
      });
      setFolders(data);
    } catch (error) {
      console.error("Error fetching folders", error);
      showMessage(`Error loading folder contents: ${error.response?.data?.message || error.message}`, "danger");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFolders();
  }, [currentFolder]);

  // Handle folder creation
  const createFolder = async () => {
    if (!newFolder.trim()) return;
    try {
      setLoading(true);
      await axios.post(`${import.meta.env.VITE_API_URL}/create-folder`, { 
        parentFolder: currentFolder, 
        folderName: newFolder 
      });
      setNewFolder(""); 
      showMessage(`Folder "${newFolder}" created successfully!`);
      fetchFolders(); 
    } catch (error) {
      console.error("Error creating folder", error);
      showMessage(`Error creating folder: ${error.response?.data?.message || error.message}`, "danger");
    } finally {
      setLoading(false);
    }
  };

  // Handle file upload
  const uploadFile = async () => {
    if (!selectedFile) return;
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("folder", currentFolder);
      
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setSelectedFile(null);
      document.getElementById('fileInput').value = ''; 
      showMessage(`File "${selectedFile.name}" uploaded successfully!`);
      fetchFolders(); 
    } catch (error) {
      console.error("Error uploading file", error);
      showMessage(`Error uploading file: ${error.response?.data?.message || error.message}`, "danger");
    } finally {
      setLoading(false);
    }
  };

  // Handle navigation to parent folder
  const navigateUp = () => {
    if (!currentFolder) return;
    
    const parts = currentFolder.split('/');
    if (parts.length <= 1) {
      setCurrentFolder("");
    } else {
      parts.pop();
      setCurrentFolder(parts.join('/'));
    }
  };

  // Handle folder navigation
  const navigateToFolder = (folderPath) => {
    setCurrentFolder(folderPath);
  };

  // Open preview modal
  const openPreview = (file) => {
    setPreviewFile(file);
    setShowPreviewModal(true);
  };

  // Get breadcrumb
  const getBreadcrumb = () => {
    if (!currentFolder) return [{ name: 'Home', path: '' }];
    
    const parts = currentFolder.split('/');
    const breadcrumb = [{ name: 'Home', path: '' }];
    
    let currentPath = '';
    parts.forEach((part, index) => {
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      breadcrumb.push({ name: part, path: currentPath });
    });
    
    return breadcrumb;
  };

  // Render Preview Modal
  const renderPreviewModal = () => {
    if (!previewFile) return null;

    const fullPath = `${import.meta.env.VITE_API_URL}/preview?path=${encodeURIComponent(previewFile.path)}`;
    const fileType = getFileType(previewFile.name);

    return (
      <div className={`fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4 ${showPreviewModal ? '' : 'hidden'}`}>
        <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 truncate">{previewFile.name}</h3>
            <button
              onClick={() => setShowPreviewModal(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-4 text-center">
            {fileType === 'image' && (
              <img 
                src={fullPath} 
                alt={previewFile.name} 
                className="max-w-full max-h-[60vh] mx-auto rounded-lg shadow-lg"
              />
            )}
            {fileType === 'video' && (
              <video 
                controls 
                className="max-w-full max-h-[60vh] mx-auto rounded-lg shadow-lg"
              >
                <source src={fullPath} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
            {fileType === 'other' && (
              <div className="flex flex-col items-center justify-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mb-4" />
                <p className="text-gray-600">Preview not available for this file type.</p>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-end space-x-3 p-4 border-t border-gray-200 bg-gray-50">
            <button
              onClick={() => setShowPreviewModal(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render List View
  const renderListView = () => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {currentFolder && (
        <div 
          onClick={navigateUp}
          className="flex items-center px-4 py-3 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-500 mr-3" />
          <span className="text-gray-700">Back to parent folder</span>
        </div>
      )}
      
      {currentFolder === "" && DEFAULT_FOLDERS.map((folder, index) => (
        <div 
          key={index} 
          onClick={() => navigateToFolder(folder)}
          className="flex items-center justify-between px-4 py-3 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
        >
          <div className="flex items-center">
            <Folder className="w-5 h-5 text-blue-500 mr-3" />
            <span className="text-gray-900">{folder}</span>
          </div>
        </div>
      ))}
      
      {folders.map((item, index) => (
        <div 
          key={index} 
          onClick={() => item.isDirectory 
            ? navigateToFolder(currentFolder 
              ? `${currentFolder}/${item.name}` 
              : item.name) 
            : null
          }
          className={`flex items-center justify-between px-4 py-3 border-b border-gray-200 hover:bg-gray-50 transition-colors ${item.isDirectory ? 'cursor-pointer' : ''}`}
        >
          <div className="flex items-center flex-1 min-w-0">
            {getFileIcon(item.name, item.isDirectory)}
            <span className="ml-3 text-gray-900 truncate">{item.name}</span>
          </div>
          {!item.isDirectory && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                openPreview(item);
              }}
              className="ml-2 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      ))}
      
      {folders.length === 0 && currentFolder !== "" && (
        <div className="px-4 py-8 text-center text-gray-500">
          <Folder className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>This folder is empty</p>
        </div>
      )}
    </div>
  );

  // Render Grid View
  const renderGridView = () => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {currentFolder && (
        <div 
          onClick={navigateUp} 
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md cursor-pointer transition-all duration-200 hover:border-blue-300"
        >
          <div className="flex flex-col items-center text-center">
            <ArrowLeft className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-700 truncate w-full">Back</span>
          </div>
        </div>
      )}

      {currentFolder === "" && DEFAULT_FOLDERS.map((folder, index) => (
        <div 
          key={index}
          onClick={() => navigateToFolder(folder)} 
          className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md cursor-pointer transition-all duration-200 hover:border-blue-300"
        >
          <div className="flex flex-col items-center text-center">
            <Folder className="w-8 h-8 text-blue-500 mb-2" />
            <span className="text-sm text-gray-900 truncate w-full">{folder}</span>
          </div>
        </div>
      ))}

      {folders.map((item, index) => (
        <div 
          key={index}
          onClick={() => item.isDirectory 
            ? navigateToFolder(currentFolder 
              ? `${currentFolder}/${item.name}` 
              : item.name) 
            : null
          }
          className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200 hover:border-blue-300 ${item.isDirectory ? 'cursor-pointer' : ''}`}
        >
          {!item.isDirectory && getFileType(item.name) === 'image' ? (
            <div className="aspect-square bg-gray-100 relative overflow-hidden">
              <img 
                src={`${import.meta.env.VITE_API_URL}/preview?path=${encodeURIComponent(item.path)}`}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    openPreview(item);
                  }}
                  className="opacity-0 hover:opacity-100 p-2 bg-white rounded-full shadow-lg transition-opacity duration-200"
                >
                  <Eye className="w-4 h-4 text-gray-700" />
                </button>
              </div>
            </div>
          ) : (
            <div className="aspect-square bg-gray-50 flex items-center justify-center">
              {getFileIcon(item.name, item.isDirectory)}
            </div>
          )}
          
          <div className="p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-900 truncate flex-1">{item.name}</span>
              {!item.isDirectory && getFileType(item.name) !== 'image' && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    openPreview(item);
                  }}
                  className="ml-2 p-1 text-gray-400 hover:text-blue-600 rounded transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      ))}

      {folders.length === 0 && currentFolder !== "" && (
        <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-500">
          <Folder className="w-16 h-16 mb-4 text-gray-300" />
          <p>This folder is empty</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Media Manager</h1>
              
              {/* Breadcrumb */}
              <nav className="flex mt-2" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-3">
                  {getBreadcrumb().map((crumb, index) => (
                    <li key={index} className="inline-flex items-center">
                      {index > 0 && (
                        <svg className="w-3 h-3 text-gray-400 mx-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                      <button
                        onClick={() => setCurrentFolder(crumb.path)}
                        className={`text-sm font-medium ${index === getBreadcrumb().length - 1 
                          ? 'text-gray-500 cursor-default' 
                          : 'text-blue-600 hover:text-blue-800'
                        }`}
                      >
                        {crumb.name}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
            
            {/* View Toggle */}
            <div className="flex bg-white rounded-lg border border-gray-300 p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Alert Messages */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg border ${
            message.type === 'danger' 
              ? 'bg-red-50 text-red-800 border-red-200' 
              : 'bg-green-50 text-green-800 border-green-200'
          }`}>
            <div className="flex items-center justify-between">
              <span>{message.text}</span>
              <button 
                onClick={() => setMessage({ text: "", type: "" })}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Create Folder */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Create New Folder
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter folder name"
                  value={newFolder}
                  onChange={(e) => setNewFolder(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && createFolder()}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button 
                  onClick={createFolder} 
                  disabled={loading || !newFolder.trim()}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <FolderPlus className="w-4 h-4 mr-2" />
                  {loading ? 'Creating...' : 'Create'}
                </button>
              </div>
            </div>

            {/* Upload File */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload File
              </label>
              <div className="flex gap-2">
                <input 
                  id="fileInput"
                  type="file" 
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <button 
                  onClick={uploadFile} 
                  disabled={loading || !selectedFile}
                  className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {loading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* File Manager */}
        {!loading && (
          <div>
            {viewMode === 'list' ? renderListView() : renderGridView()}
          </div>
        )}

        {/* Preview Modal */}
        {renderPreviewModal()}
      </div>
    </div>
  );
};

export default Media;