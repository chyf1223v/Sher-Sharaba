import React, { useState, useEffect, useRef } from 'react';

// Sample data - easily replaceable with API data
const poems = [
  {
    id: 1,
    title: "कविता संगोष्ठी",
    author: "कवि संगोष्ठी",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    lines: `शब्द हमारे साथी हैं, ख़याल हमारे मीत,
कविता का संसार बसा, हर दिल के समीप।
झरना-सा झरते भाव हैं, नदी-सा बहता ज्ञान,
शेर शराबा के संग, खिलता हर अज्ञात।
साहित्य की गलियों में, चलते-चलते आज,
मिलेगा हर शब्द में, नया-नया अंदाज़।`,
    category: "प्रेरणादायक",
    date: "2024-01-15"
  },
  {
    id: 2,
    title: "जज़्बात की कहानी",
    author: "हिंदाव्य संग्रह",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop",
    lines: `कलम से बहते हैं जज़्बात, लफ़्ज़ों में रंगीनियाँ,
शब्दों की छांव में, छुपी हैं सदीयों की कहानियाँ।
हिंदाव्य की ये सौगात, हर पाठक के नाम,
कविता का जादू है, दिलों का सलाम।`,
    category: "भावनात्मक",
    date: "2024-01-20"
  },
  {
    id: 3,
    title: "प्रकृति का गान",
    author: "प्रकृति प्रेमी",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    lines: `पंछी गाते हैं मधुर गीत, हवाएं करती हैं प्रीत,
फूलों की महक से भरा, यह जग का संगीत।
सूरज की किरणों में, छुपा है जीवन का राज,
प्रकृति माता के आंचल में, मिलता है सुख-शांति का आनंद।`,
    category: "प्रकृति",
    date: "2024-01-25"
  },
  {
    id: 4,
    title: "सपनों का राजा",
    author: "स्वप्न दर्शी",
    image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=300&fit=crop",
    lines: `सपनों की दुनिया में, बसता है एक राजा,
जो देता है हर दिल को, उम्मीदों का साजा।
रात के अंधेरों में, चमकता है तारा,
सपनों का यह राजा, सबका है प्यारा।`,
    category: "कल्पना",
    date: "2024-01-30"
  },
  {
    id: 5,
    title: "जीवन की राह",
    author: "जीवन यात्री",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=300&fit=crop",
    lines: `चलता रहा मैं जीवन की राहों पर,
हर मोड़ पर मिला नया सबक और सहारा।
कठिनाइयों ने सिखाया संघर्ष करना,
सफलता की मंजिल पायी मैंने धैर्य से भरा।`,
    category: "जीवन",
    date: "2024-02-05"
  }
];

const PoetrySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animatedText, setAnimatedText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const autoPlayRef = useRef(null);
  
  const heading = "शेर-शराबा प्रस्तुत करता है — 'हिंदाव्य'।";

  // Animated heading effect
  useEffect(() => {
    let i = 0;
    setAnimatedText('');
    const interval = setInterval(() => {
      setAnimatedText(heading.slice(0, i + 1));
      i++;
      if (i === heading.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Auto-play functionality - fixed with useRef
  useEffect(() => {
    if (autoPlay) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % poems.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + poems.length) % poems.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const currentPoem = poems[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-amber-50 py-4 px-2 sm:py-8 sm:px-4 font-serif">
      {/* Animated Header */}
      <div className="text-center mb-4 sm:mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-r from-rose-500 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
          </div>
        </div>
        
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 mb-2 sm:mb-4 tracking-wide min-h-[40px] sm:min-h-[60px] flex items-center justify-center px-2">
          <span className="text-center leading-tight">{animatedText}</span>
          <span className="animate-pulse ml-1">|</span>
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 font-medium italic px-4">
          शब्दों के सागर में डूबे, कविता के मोती चुने
        </p>
      </div>

      {/* Main Slider Container */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border-2 border-rose-100">
          {/* Slide Content */}
          <div 
            className="relative min-h-[600px] sm:min-h-[500px] md:min-h-[500px]"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEiIGZpbGw9InJnYmEoMjE1LCA1NiwgIDEyMCwgMC4xKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')]"></div>
            
            {/* Content */}
            <div className="relative z-10 h-full flex flex-col md:flex-row items-center p-4 sm:p-6 md:p-8 lg:p-12 gap-4 sm:gap-6 md:gap-8">
              
              {/* Poetry Section */}
              <div className="w-full md:w-1/2 order-2 md:order-1">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl border border-pink-200 transform transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl">
                  {/* Poem Meta */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-2 sm:mb-3">
                      <span className="px-2 sm:px-3 py-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs sm:text-sm rounded-full font-medium">
                        {currentPoem.category}
                      </span>
                      <span className="text-gray-500 text-xs sm:text-sm">{currentPoem.date}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2 leading-tight">
                      {currentPoem.title}
                    </h2>
                    <p className="text-gray-600 italic text-sm sm:text-base">— {currentPoem.author}</p>
                  </div>
                  
                  {/* Poem Lines */}
                  <div className="prose prose-sm sm:prose-lg max-w-none">
                    <p className="whitespace-pre-line text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg font-medium">
                      {currentPoem.lines}
                    </p>
                  </div>
                  
                  {/* Decorative elements */}
                  <div className="flex justify-between mt-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-200 to-amber-300 opacity-50"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-200 to-rose-300 opacity-50"></div>
                  </div>
                </div>
              </div>

              {/* Image Section */}
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="relative group overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl border-4 border-white">
                  <img
                    src={currentPoem.image}
                    alt={currentPoem.title}
                    className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6 text-white">
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2">{currentPoem.title}</h3>
                      <p className="text-xs sm:text-sm opacity-90">{currentPoem.author}</p>
                    </div>
                  </div>
                  
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 transform translate-x-1/2 -translate-y-1/2 rotate-45"></div>
                  
                  {/* Slide Counter */}
                  <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                    <span className="text-white text-sm font-bold">{currentIndex + 1}/{poems.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="absolute bottom-2 sm:bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-2 sm:gap-4 bg-white/90 backdrop-blur-sm rounded-full px-3 sm:px-6 py-2 sm:py-3 shadow-lg z-20">
            
            {/* Previous Button */}
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-95"
              aria-label="Previous slide"
            >
              <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-1 sm:gap-2">
              {poems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 w-4 sm:w-6 lg:w-8' 
                      : 'bg-gray-300 hover:bg-gray-400 w-2 sm:w-3'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-95"
              aria-label="Next slide"
            >
              <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Auto-play Toggle */}
            <div className="ml-2 sm:ml-4">
              <button
                onClick={() => setAutoPlay(!autoPlay)}
                className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-all duration-300 ${
                  autoPlay 
                    ? 'bg-green-500 text-white hover:bg-green-600' 
                    : 'bg-gray-300 text-gray-600 hover:bg-gray-400'
                } shadow-md`}
                title={autoPlay ? 'Pause Auto-play' : 'Start Auto-play'}
                aria-label={autoPlay ? 'Pause Auto-play' : 'Start Auto-play'}
              >
                {autoPlay ? (
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-7xl mx-auto mt-3 sm:mt-6 px-2 sm:px-4">
        <div className="w-full bg-pink-200 rounded-full h-1 sm:h-2">
          <div 
            className="bg-gradient-to-r from-pink-500 to-rose-500 h-1 sm:h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex + 1) / poems.length) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 sm:mt-3">
          <span className="text-xs sm:text-sm text-gray-600 font-medium">
            {currentPoem.title}
          </span>
          <span className="text-xs sm:text-sm text-gray-600 font-medium">
            {currentIndex + 1} / {poems.length}
          </span>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-8 text-center text-gray-600 text-sm">
        <p>© 2024 हिंदाव्य | सभी अधिकार सुरक्षित</p>
        <div className="mt-2 flex justify-center space-x-4">
          <button className="text-pink-600 hover:text-rose-700">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
          </button>
          <button className="text-pink-600 hover:text-rose-700">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
            </svg>
          </button>
          <button className="text-pink-600 hover:text-rose-700">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PoetrySlider;