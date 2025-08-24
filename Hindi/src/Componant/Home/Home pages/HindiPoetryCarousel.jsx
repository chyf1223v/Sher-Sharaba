import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import axios from 'axios';

const  HindiPoetryCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentHeaderSlide, setCurrentHeaderSlide] = useState(0);
  const [animatedText, setAnimatedText] = useState('');
  const [getData , setGetData] = useState(false);
  // const backendURL = "http://localhost:3000"; // define once at top

  
  // Different header texts for header slider
  const headerTexts = [
    "शेर-शराबा प्रस्तुत करता है — 'हिंदाव्य' ।",
    "कविता के रंग में रंगे — 'हिंदाव्य' ।",
    "शब्दों का जादू लेकर आया — 'हिंदाव्य' ।"
  ];
  
  const subtitle = "शब्दों के सागर में डूबें, कविता के मोती चुनें";

  // Sample data for content carousel
  const slides = [
    {
      poem: `स्यादी से उठकर हुए, अक्षर यह अन्मोल,
पाठक के मन में रचे, एक नया भू-गोला।
हिदाय की महिमा अपार, शब्दों का यह संसार,
शेर-शराबा के साथ, करें काव्य का व्यापार।
खोजें भावों की गहराई, छुपे रसों की शाह,
हर शब्द में छिपी है, एक अनकही चाह।`,
      author: "लेखक मिलन",
      image: "/api/placeholder/400/300"
    },
    {
      poem: `कलम की स्याही से लिखे, भावों के यह गीत,
हृदय में बसे एहसास, बनते हैं संगीत।
शब्दों का जादू अनूठा, मन को करे मदहोश,
हिदाय के इस संसार में, मिलती है खुशी और खोश।
रंग-बिरंगे ख्वाबों से, सजता है यह संसार,
प्रेम की मिठास लिए, आता है बहार।`,
      author: "काव्य प्रेमी",
      image: "/api/placeholder/400/300"
    },
    {
      poem: `दिल की बात कहने को, शब्द बनते हैं साथी,
भावनाओं का मेला, मन में चलता रहता है।
हिदाय की इस दुनिया में, खुशियों का है राज,
शेर-शराबा के नाम से, गूंजता है आवाज।
सपनों की इस वादी में, उमंग है भरपूर,
काव्य के इस सागर में, मिलता है सुर।`,
      author: "शायर दिल",
      image: "/api/placeholder/400/300"
    }
  ];

  // Animate header text letter by letter
  useEffect(() => {
    let index = 0;
    const currentText = headerTexts[currentHeaderSlide];
    setAnimatedText('');
    
    const timer = setInterval(() => {
      if (index <= currentText.length) {
        setAnimatedText(currentText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);

    return () => clearInterval(timer);
  }, [currentHeaderSlide]);

  // Auto-slide for header (independent)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeaderSlide((prev) => (prev + 1) % headerTexts.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Auto-slide for content carousel (independent)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);


  useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/GetStoryData`);
      console.log("Fetched Story Data:", response.data); // 🔍 Console log
      setGetData(response.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  fetchData();
}, []);


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToHeaderSlide = (index) => {
    setCurrentHeaderSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20px 20px, #ec4899 2px, transparent 2px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 border-4 border-pink-200 rounded-full opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 border-4 border-rose-200 rounded-full opacity-20"></div>
      <div className="absolute top-1/3 right-20 w-16 h-16 bg-pink-200 rounded-full opacity-20"></div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header Slider Section */}
        <div className="text-center mb-12">
          {/* Decorative Logo */}
          <div className="mb-6">
            <div className="inline-block w-16 h-16 border-4 border-pink-400 rounded-full relative">
              <div className="absolute inset-2 border-2 border-pink-300 rounded-full">
                <div className="absolute inset-1 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">हिंद</span>
                </div>
              </div>
            </div>
          </div>

          {/* Header Slider Container */}
          <div className="relative bg-white bg-opacity-30 rounded-2xl p-8 mb-6 backdrop-blur-sm">
            {/* Animated Header Title */}
            <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4 font-serif min-h-[80px] flex items-center justify-center">
              {animatedText}
              <span className="animate-pulse">|</span>
            </h1>

            {/* Header Slider Indicators */}
            <div className="flex justify-center space-x-2 mb-4">
              {headerTexts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToHeaderSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentHeaderSlide
                      ? 'bg-pink-500 scale-125'
                      : 'bg-pink-200 hover:bg-pink-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Main Content Carousel Container */}
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Content Carousel */}
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                    {/* Text Content */}
                    <div className="flex flex-col justify-center">
                      <div className="mb-6">
                        <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-rose-400 mb-4"></div>
                        <pre className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap font-serif">
                          {slide.poem}
                        </pre>
                      </div>
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center mr-3">
                          <span className="text-white text-sm font-bold">✒</span>
                        </div>
                        <p className="text-pink-600 font-semibold">{slide.author}</p>
                      </div>
                    </div>

                    {/* Image Section */}
                   <div className="flex items-center justify-center">
  <div className="relative">
    {getData?.data?.length > 0 && (
      <div className="w-80 h-64 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl shadow-lg overflow-hidden">
       <img
  src={`${import.meta.env.VITE_API_URL}/uploads/media/${getData.data[currentSlide]?.coverImage}`}
  alt={getData.data[currentSlide]?.title}
  className="w-full h-full object-cover"
/>
      </div>
    )}
    <div className="absolute -top-2 -right-2 w-6 h-6 bg-pink-400 rounded-full opacity-60"></div>
    <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-rose-400 rounded-full opacity-60"></div>
  </div>
</div>

                    
                  </div>
                </div>
              ))}
            </div>

            {/* Content Carousel Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-pink-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-pink-600" />
            </button>
          </div>

          {/* Content Carousel Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-pink-500 scale-125'
                    : 'bg-pink-200 hover:bg-pink-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Decorative Bottom Elements */}
        <div className="flex justify-center mt-12 space-x-4">
          <div className="w-2 h-2 bg-pink-300 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-rose-300 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  );
};

export default HindiPoetryCarousel;