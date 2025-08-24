import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, BookOpen, Calendar, Tag, X, Check, Edit2, Trash2, Mail } from 'lucide-react';

const WordLearningSection = () => {
  const [words, setWords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('सभी');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingWord, setEditingWord] = useState(null);
  const [email, setEmail] = useState('');
  const [newWord, setNewWord] = useState({
    word: '',
    meaning: '',
    category: 'संज्ञा',
    example: ''
  });

  // Categories
  const categories = ['सभी', 'संज्ञा', 'क्रिया', 'विशेषण', 'अव्यय', 'मुहावरे'];

  // Initial dictionary data
  const initialWords = [
    {
      id: 1,
      word: 'अनुराग',
      meaning: 'प्रेम, स्नेह, लगाव',
      category: 'संज्ञा',
      example: 'उसके मन में संगीत के प्रति अनुराग था।',
      date: '19 मई, 2025'
    },
    {
      id: 2,
      word: 'उत्कंठा',
      meaning: 'उत्सुकता, व्याकुलता, बेचैनी',
      category: 'संज्ञा',
      example: 'परीक्षा परिणाम की उत्कंठा में वह सो नहीं पा रहा था।',
      date: '18 मई, 2025'
    },
    {
      id: 3,
      word: 'सौम्य',
      meaning: 'शांत, मृदु, कोमल',
      category: 'विशेषण',
      example: 'उसका सौम्य व्यवहार सभी को पसंद आता था।',
      date: '17 मई, 2025'
    },
    {
      id: 4,
      word: 'विभ्रम',
      meaning: 'भ्रम, गलतफहमी, धोखा',
      category: 'संज्ञा',
      example: 'यह केवल एक विभ्रम था, सच्चाई कुछ और थी।',
      date: '16 मई, 2025'
    },
    {
      id: 5,
      word: 'झरोखा',
      meaning: 'खिड़की, छोटी खिड़की',
      category: 'संज्ञा',
      example: 'महल के झरोखे से राजा प्रजा को देखता था।',
      date: '15 मई, 2025'
    },
    {
      id: 6,
      word: 'विचार',
      meaning: 'सोच, चिंतन, ख्याल',
      category: 'संज्ञा',
      example: 'इस विषय पर गहरा विचार करना आवश्यक है।',
      date: '14 मई, 2025'
    }
  ];

  // Load words from memory on component mount
  useEffect(() => {
    setWords(initialWords);
  }, []);

  // Filter words based on search and category
  const filteredWords = useMemo(() => {
    return words.filter(word => {
      const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           word.meaning.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'सभी' || word.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [words, searchTerm, selectedCategory]);

  // Add new word
  const handleAddWord = () => {
    if (newWord.word.trim() && newWord.meaning.trim()) {
      const wordToAdd = {
        id: Date.now(),
        ...newWord,
        date: new Date().toLocaleDateString('hi-IN', { 
          day: 'numeric', 
          month: 'long', 
          year: 'numeric' 
        })
      };
      setWords([wordToAdd, ...words]);
      setNewWord({ word: '', meaning: '', category: 'संज्ञा', example: '' });
      setShowAddModal(false);
    }
  };

  // Edit word
  const handleEditWord = (word) => {
    setEditingWord(word.id);
    setNewWord({
      word: word.word,
      meaning: word.meaning,
      category: word.category,
      example: word.example || ''
    });
  };

  // Update word
  const handleUpdateWord = () => {
    if (newWord.word.trim() && newWord.meaning.trim()) {
      setWords(words.map(word => 
        word.id === editingWord 
          ? { ...word, ...newWord }
          : word
      ));
      setEditingWord(null);
      setNewWord({ word: '', meaning: '', category: 'संज्ञा', example: '' });
    }
  };

  // Delete word
  const handleDeleteWord = (id) => {
    setWords(words.filter(word => word.id !== id));
  };

  // Reset form
  const resetForm = () => {
    setNewWord({ word: '', meaning: '', category: 'संज्ञा', example: '' });
    setShowAddModal(false);
    setEditingWord(null);
  };

  // Handle email subscription
  const handleSubscribe = () => {
    if (email.trim()) {
      alert(`धन्यवाद! ${email} को दैनिक शब्दावली के लिए सब्सक्राइब कर दिया गया है।`);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              दैनिक शब्दावली प्राप्त करें
            </h1>
            <p className="text-xl mb-8 text-pink-100">
              हर दिन अपने ईमेल पर नया शब्द और साहित्यिक प्रेरणा प्राप्त करने के लिए सदस्यता लें
            </p>
            
            {/* Email Subscription */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="अपना ईमेल दर्ज करें"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-auto"
              />
              <button
                onClick={handleSubscribe}
                className="bg-amber-600 hover:bg-amber-700 px-8 py-3 rounded-full font-semibold transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                सदस्यता लें
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-rose-600 border-l-4 border-rose-500 pl-4">
            शब्द सीखें
          </h2>
        </div>

        {/* Three Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1 - Word Matching Game */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-xl font-bold text-rose-600 mb-4">शब्द जुड़वा खेल</h3>
            <p className="text-gray-600 mb-6">
              शब्दों और उनके अर्थों को मिलाकर अपना शब्द भंडार बढ़ाएं
            </p>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full font-semibold transition-colors"
            >
              खेलें
            </button>
          </div>

          {/* Card 2 - Today's Quiz */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-xl font-bold text-rose-600 mb-4">आज का क्विज</h3>
            <p className="text-gray-600 mb-6">
              पिछले सप्ताह के शब्दों पर आधारित एक क्विज
            </p>
            <button className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full font-semibold transition-colors">
              शुरू करें
            </button>
          </div>

          {/* Card 3 - Word Crossword */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-xl font-bold text-rose-600 mb-4">शब्द वर्गपहेली</h3>
            <p className="text-gray-600 mb-6">
              हिंदी शब्दों की एक रोचक वर्गपहेली
            </p>
            <button className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full font-semibold transition-colors">
              खेलें
            </button>
          </div>
        </div>

        {/* Search and Categories Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="शब्द खोजें..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
            />
          </div>

          {/* Add Word Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            नया शब्द जोड़ें
          </button>
        </div>

        {/* Words Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredWords.map(word => (
            <div key={word.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="w-3 h-3" />
                  {word.date}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleEditWord(word)}
                    className="p-1 text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleDeleteWord(word.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">{word.word}</h3>
              
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-3 h-3 text-rose-500" />
                <span className="text-xs bg-rose-100 text-rose-700 px-2 py-1 rounded-full">
                  {word.category}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-3">{word.meaning}</p>
              
              {word.example && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">उदाहरण:</p>
                  <p className="text-sm text-gray-700 italic">"{word.example}"</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredWords.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">कोई शब्द नहीं मिला</p>
            <p className="text-gray-400">कृपया अपना खोज शब्द बदलें या नया शब्द जोड़ें</p>
          </div>
        )}

        {/* Add/Edit Word Modal */}
        {(showAddModal || editingWord) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  {editingWord ? 'शब्द संपादित करें' : 'नया शब्द जोड़ें'}
                </h3>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    शब्द *
                  </label>
                  <input
                    type="text"
                    value={newWord.word}
                    onChange={(e) => setNewWord({...newWord, word: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="शब्द लिखें..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    अर्थ *
                  </label>
                  <input
                    type="text"
                    value={newWord.meaning}
                    onChange={(e) => setNewWord({...newWord, meaning: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="अर्थ लिखें..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    श्रेणी
                  </label>
                  <select
                    value={newWord.category}
                    onChange={(e) => setNewWord({...newWord, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    {categories.slice(1).map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    उदाहरण (वैकल्पिक)
                  </label>
                  <textarea
                    value={newWord.example}
                    onChange={(e) => setNewWord({...newWord, example: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 h-20 resize-none"
                    placeholder="उदाहरण वाक्य लिखें..."
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={editingWord ? handleUpdateWord : handleAddWord}
                  className="flex-1 bg-rose-500 text-white py-2 rounded-lg hover:bg-rose-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  {editingWord ? 'अपडेट करें' : 'जोड़ें'}
                </button>
                <button
                  onClick={resetForm}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  रद्द करें
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WordLearningSection;
