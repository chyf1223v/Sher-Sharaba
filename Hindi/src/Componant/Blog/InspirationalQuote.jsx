import React, { useState } from 'react';

const InspirationalQuote = () => {
  // Sample quotes data - you can replace this with backend data later
  const quotes = [
    {
      id: 1,
      text: "काव्य वह है जो हृदय से निकलकर हृदय तक पहुंचे, मस्तिष्क से निकलकर मस्तिष्क तक पहुंचे वह तो विज्ञान है।",
      author: "सूर्यकांत त्रिपाठी 'निराला'",
      category: "काव्य"
    },
    {
      id: 2,
      text: "जो व्यक्ति अपने आप को छोटा समझता है, वह वास्तव में छोटा है। जो अपने आप को बड़ा समझता है, वह बड़ा है।",
      author: "हरिवंश राय बच्चन",
      category: "प्रेरणा"
    },
    {
      id: 3,
      text: "वीर भोग्या वसुंधरा - यह पृथ्वी वीरों की है, कायरों की नहीं।",
      author: "रामधारी सिंह दिनकर",
      category: "वीरता"
    },
    {
      id: 4,
      text: "जीवन में सफलता का रहस्य है - कठोर परिश्रम, दृढ़ संकल्प और अटूट विश्वास।",
      author: "महादेवी वर्मा",
      category: "सफलता"
    }
  ];

  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const currentQuote = quotes[currentQuoteIndex];

  const nextQuote = () => {
    setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  const prevQuote = () => {
    setCurrentQuoteIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Main Quote Card */}
        <div className="bg-white/40 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-white/40">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-rose-700 mb-4">
              प्रेरणादायक विचार
            </h1>
            <div className="w-24 h-1 bg-rose-600 mx-auto rounded-full"></div>
          </div>

          {/* Quote Content */}
          <div className="text-center mb-8">
            {/* Quote Icon */}
            <div className="mb-6">
              <svg className="w-12 h-12 text-rose-600 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-10zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>

            {/* Quote Text */}
            <blockquote className="text-xl md:text-2xl lg:text-3xl font-medium text-gray-800 leading-relaxed mb-8 italic">
              "{currentQuote.text}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="w-16 h-0.5 bg-rose-400 rounded-full"></div>
              <p className="text-lg md:text-xl text-rose-700 font-semibold">
                {currentQuote.author}
              </p>
              <div className="w-16 h-0.5 bg-rose-400 rounded-full"></div>
            </div>

            {/* Category Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-rose-100 border border-rose-300 rounded-full">
              <span className="text-rose-700 font-medium">{currentQuote.category}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center space-x-6">
            <button
              onClick={prevQuote}
              className="p-3 rounded-full bg-white/60 hover:bg-white/80 transition-all duration-300 backdrop-blur-sm border border-rose-200 shadow-md"
              aria-label="Previous quote"
            >
              <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>

            {/* Quote Counter */}
            <div className="flex space-x-2">
              {quotes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuoteIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentQuoteIndex 
                      ? 'bg-rose-600 scale-125' 
                      : 'bg-rose-300 hover:bg-rose-400'
                  }`}
                  aria-label={`Go to quote ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextQuote}
              className="p-3 rounded-full bg-white/60 hover:bg-white/80 transition-all duration-300 backdrop-blur-sm border border-rose-200 shadow-md"
              aria-label="Next quote"
            >
              <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>

          {/* Bottom Quote Count */}
          <div className="text-center mt-8">
            <p className="text-rose-600 text-sm font-medium">
              {currentQuoteIndex + 1} / {quotes.length}
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-300/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-rose-300/30 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-5 w-16 h-16 bg-pink-300/30 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default InspirationalQuote;