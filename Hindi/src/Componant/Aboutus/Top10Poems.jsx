import React, { useEffect, useState } from "react";
import { Heart, Eye, Play, Pause, ArrowLeft, ArrowRight, Star, Sparkles } from "lucide-react";

const demoPoems = [
  {
    id: 1,
    title: "कृष्ण लीला",
    author: "सूरदास",
    lines: [
      "मैया कहो कारो है काली",
      "मैं तो दही खायो गोपाली",
      "सूरदास प्रभु कहत कान्हा",
      "मैं नहीं माखन खायो माली"
    ],
    likes: "4.2K",
    views: "12K",
    category: "भक्ति",
    gradient: "from-blue-600 via-purple-600 to-indigo-700",
    bgPattern: "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)"
  },
  {
    id: 2,
    title: "राम भजन",
    author: "तुलसीदास",
    lines: [
      "मंगल भवन अमंगल हारी",
      "द्रवउ सो दसरथ अजिर बिहारी",
      "राम सों नाम जपत जग जना",
      "पावत सुलभ सुख परम पद धामा"
    ],
    likes: "4.2K",
    views: "12K",
    category: "भक्ति",
    gradient: "from-orange-600 via-red-600 to-pink-700",
    bgPattern: "radial-gradient(circle at 30% 40%, rgba(251, 146, 60, 0.3) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(239, 68, 68, 0.3) 0%, transparent 50%)"
  },
  {
    id: 3,
    title: "शिव स्तुति",
    author: "कालिदास",
    lines: [
      "नमः शिवाय शान्ताय",
      "सच्चिदानन्द मूर्तये",
      "निश्कलाय निवृत्ताय",
      "निराभासाय योगिने"
    ],
    likes: "3.9K",
    views: "9K",
    category: "स्तुति",
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    bgPattern: "radial-gradient(circle at 25% 25%, rgba(16, 185, 129, 0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.3) 0%, transparent 50%)"
  },
  {
    id: 4,
    title: "माँ सरस्वती वंदना",
    author: "विद्या सागर",
    lines: [
      "या कुन्देन्दुतुषारहारधवला",
      "या शुभ्रवस्त्रावृता",
      "या वीणावरदण्डमण्डितकरा",
      "या श्वेतपद्मासना"
    ],
    likes: "5.1K",
    views: "15K",
    category: "वंदना",
    gradient: "from-pink-600 via-rose-600 to-fuchsia-700",
    bgPattern: "radial-gradient(circle at 40% 30%, rgba(236, 72, 153, 0.3) 0%, transparent 50%), radial-gradient(circle at 60% 70%, rgba(251, 113, 133, 0.3) 0%, transparent 50%)"
  },
  {
    id: 5,
    title: "प्रकृति का गान",
    author: "सुमित्रानंदन पंत",
    lines: [
      "वन में लहराती है हरियाली",
      "फूलों की महक से भरी डाली",
      "चिड़ियों के मधुर गीत सुनाई",
      "प्रकृति की सुंदरता मन को भाई"
    ],
    likes: "3.8K",
    views: "11K",
    category: "प्रकृति",
    gradient: "from-green-600 via-lime-600 to-emerald-700",
    bgPattern: "radial-gradient(circle at 35% 45%, rgba(34, 197, 94, 0.3) 0%, transparent 50%), radial-gradient(circle at 65% 55%, rgba(132, 204, 22, 0.3) 0%, transparent 50%)"
  },
  {
    id: 6,
    title: "मातृभूमि का गान",
    author: "मैथिलीशरण गुप्त",
    lines: [
      "भारत माता की जय हो",
      "गंगा यमुना की जय हो",
      "हिमालय की ऊंची चोटी",
      "सबकी रक्षा करती मोती"
    ],
    likes: "6.2K",
    views: "18K",
    category: "देशभक्ति",
    gradient: "from-amber-600 via-orange-600 to-red-700",
    bgPattern: "radial-gradient(circle at 50% 30%, rgba(245, 158, 11, 0.3) 0%, transparent 50%), radial-gradient(circle at 30% 70%, rgba(249, 115, 22, 0.3) 0%, transparent 50%)"
  }
];

const Top10Carousel = () => {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const maxSlides = demoPoems.length;

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setIsAnimating(true);
      setIndex((prev) => (prev + 1) % maxSlides);
      setTimeout(() => setIsAnimating(false), 700);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [maxSlides, isPlaying]);

  const next = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev + 1) % maxSlides);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const prev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIndex((prev) => (prev - 1 + maxSlides) % maxSlides);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const goToSlide = (slideIndex) => {
    if (isAnimating || slideIndex === index) return;
    setIsAnimating(true);
    setIndex(slideIndex);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const toggleAutoplay = () => {
    setIsPlaying(!isPlaying);
  };

  const currentPoem = demoPoems[index];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-pink-200/40 via-rose-200/40 to-pink-300/40 animate-pulse"></div>
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-pink-300/40 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-rose-300/40 rounded-full blur-3xl animate-bounce" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Floating Header */}
        <div className="text-center mb-16 relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 mb-4 tracking-tight">
            शीर्ष १०
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 tracking-wide">
            काव्य संग्रह
          </h2>
          <p className="text-xl text-gray-700 italic mb-8">
            अमर साहित्यिक रचनाएं
          </p>
          
          {/* Animated Progress Ring */}
          <div className="flex justify-center mb-8">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(index + 1) * (251.2 / maxSlides)} 251.2`}
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{index + 1}</div>
                  <div className="text-sm text-gray-300">/ {maxSlides}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Carousel Card */}
        <div className="relative max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            {/* Card Container */}
            <div 
              className="relative"
              style={{
                background: currentPoem.bgPattern,
                backgroundSize: 'cover'
              }}
            >
              <div 
                className={`bg-gradient-to-br ${currentPoem.gradient} p-1 rounded-3xl`}
                onMouseEnter={() => setHoveredCard(true)}
                onMouseLeave={() => setHoveredCard(false)}
              >
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-2xl border border-pink-200">
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 opacity-30">
                    <Star className="w-16 h-16 text-pink-500 animate-spin" style={{ animationDuration: '8s' }} />
                  </div>
                  <div className="absolute bottom-4 left-4 opacity-30">
                    <Sparkles className="w-12 h-12 text-rose-500 animate-pulse" />
                  </div>

                  {/* Header Section */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <span className={`px-6 py-3 bg-gradient-to-r ${currentPoem.gradient} text-white text-lg font-bold rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200`}>
                          {currentPoem.category}
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {index + 1}
                          </div>
                          <span className="text-gray-300 text-sm">रैंक</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-4 text-red-500">
                          <Heart className="w-5 h-5 fill-current" />
                          <span className="text-gray-800 font-semibold">{currentPoem.likes}</span>
                        </div>
                        <div className="flex items-center gap-4 text-blue-500">
                          <Eye className="w-5 h-5" />
                          <span className="text-gray-800 font-semibold">{currentPoem.views}</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-4xl md:text-6xl font-black text-gray-800 mb-4 leading-tight">
                      {currentPoem.title}
                    </h3>
                    <p className="text-2xl text-gray-600 italic font-medium">
                      रचयिता: {currentPoem.author}
                    </p>
                  </div>

                  {/* Poetry Content */}
                  <div className="bg-gradient-to-r from-pink-50/80 to-rose-50/80 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-pink-200/50 shadow-xl">
                    <div className="space-y-4">
                      {currentPoem.lines.map((line, i) => (
                        <div 
                          key={i}
                          className="text-2xl md:text-3xl text-gray-800 font-medium leading-relaxed transform hover:scale-105 transition-transform duration-300 cursor-pointer hover:text-pink-600"
                          style={{ 
                            animationDelay: `${i * 0.2}s`,
                            animation: `fadeInUp 0.8s ease-out ${i * 0.2}s both`
                          }}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex justify-center">
                    <button className="px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-pink-500/50 transform hover:scale-110 transition-all duration-300 hover:rotate-2">
                      पूरी रचना पढ़ें
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 bg-white/80 backdrop-blur-md text-pink-600 p-4 rounded-full shadow-2xl hover:bg-white/90 transition-all duration-300 transform hover:scale-125 disabled:opacity-50 border border-pink-200"
              onClick={prev}
              disabled={isAnimating}
            >
              <ArrowLeft size={24} />
            </button>
            <button
              className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 bg-white/80 backdrop-blur-md text-pink-600 p-4 rounded-full shadow-2xl hover:bg-white/90 transition-all duration-300 transform hover:scale-125 disabled:opacity-50 border border-pink-200"
              onClick={next}
              disabled={isAnimating}
            >
              <ArrowRight size={24} />
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex justify-center items-center gap-8 mt-12">
          {/* Slide Indicators */}
          <div className="flex gap-3">
            {demoPoems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`h-4 rounded-full transition-all duration-500 transform hover:scale-125 ${
                  idx === index 
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 w-12 shadow-lg' 
                    : 'bg-pink-300/50 hover:bg-pink-300/70 w-4'
                }`}
              />
            ))}
          </div>

          {/* Autoplay Toggle */}
          <button
            onClick={toggleAutoplay}
            className={`w-16 h-16 flex items-center justify-center rounded-full transition-all duration-300 shadow-2xl border-2 ${
              isPlaying 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-400 hover:from-green-600 hover:to-emerald-600' 
                : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
            } transform hover:scale-110`}
            title={isPlaying ? 'Pause Auto-play' : 'Start Auto-play'}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
          </button>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Top10Carousel;