import React from 'react';

export default function HindiPoetryDisplay() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Main Poetry Container */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-amber-200/50 p-8 md:p-12 relative overflow-hidden">
          {/* Decorative Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <pattern id="lotus" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="2" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#lotus)" />
            </svg>
          </div>
          
          {/* Header Decoration */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-amber-400"></div>
              <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse"></div>
              <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-amber-400"></div>
            </div>
          </div>
          
          {/* Main Text Content */}
          <div className="relative z-10 text-center space-y-6">
            <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-800 leading-relaxed tracking-wide">
              <span className="inline-block hover:text-amber-600 transition-colors duration-300">
                शब्दों की शक्ति के द्वारा,
              </span>
              <br />
              <span className="inline-block hover:text-amber-600 transition-colors duration-300">
                हम पारंपरिक भारतीय साहित्य के सौंदर्य को
              </span>
              <br />
              <span className="inline-block hover:text-amber-600 transition-colors duration-300">
                वर्तमान युग में पुनर्जीवित करते हैं।
              </span>
            </p>
            
            <div className="my-8">
              <div className="flex justify-center">
                <div className="w-24 h-0.5 bg-gradient-to-r from-amber-300 to-orange-400 rounded-full"></div>
              </div>
            </div>
            
            <p className="text-xl md:text-2xl lg:text-3xl font-light text-gray-700 leading-relaxed">
              <span className="inline-block hover:text-orange-600 transition-colors duration-300">
                हमारा विश्वास है कि कविता सिर्फ शब्द नहीं,
              </span>
              <br />
              <span className="inline-block hover:text-orange-600 transition-colors duration-300">
                बल्कि आत्मा की आवाज़ है जो हमें
              </span>
              <br />
              <span className="inline-block hover:text-orange-600 transition-colors duration-300">
                हमारी जड़ों से जोड़ती है और
              </span>
              <br />
              <span className="inline-block hover:text-orange-600 transition-colors duration-300">
                नए सपनों की ओर ले जाती है।
              </span>
            </p>
          </div>
          
          {/* Footer Decoration */}
          <div className="flex justify-center mt-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-orange-400"></div>
              <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div>
              <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-orange-400"></div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-amber-300 rounded-full animate-bounce opacity-60"></div>
        <div className="absolute bottom-20 right-10 w-3 h-3 bg-orange-300 rounded-full animate-bounce opacity-60" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-1/2 left-5 w-1 h-1 bg-red-300 rounded-full animate-ping opacity-40"></div>
        <div className="absolute top-1/3 right-5 w-1 h-1 bg-amber-400 rounded-full animate-ping opacity-40" style={{animationDelay: '1s'}}></div>
      </div>
    </div>
  );
}