import React, { useState } from 'react';
import { BookOpen, Palette, Users, MessageCircle, Leaf, Globe } from 'lucide-react';

const HamaraBrandDesign = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const brandFeatures = [
    {
      id: 1,
      icon: <BookOpen className="w-8 h-8 text-orange-500" />,
      title: "साहित्यिक विरासत",
      description: "हम भारतीय साहित्य की समृद्ध परंपरा को संजोते हैं और इसे नई पीढ़ी तक पहुंचाने का प्रयास करते हैं। हम शुद्ध और परिष्कृत भाषा का उपयोग करते हुए, पारंपरिक मूल्यों को आधुनिक संदर्भों में प्रस्तुत करते हैं।"
    },
    {
      id: 2,
      icon: <Palette className="w-8 h-8 text-purple-500" />,
      title: "कलात्मक अभिव्यक्ति",
      description: "शेर शराबा में, हम विभिन्न कला रूपों के माध्यम से अपनी भावनाओं और विचारों को व्यक्त करते हैं। चित्रकला, कविता, गीत या नृत्य - हर माध्यम से हम संस्कृति का उत्सव मनाते हैं।"
    },
    {
      id: 3,
      icon: <Leaf className="w-8 h-8 text-green-500" />,
      title: "प्रकृति से संबंध",
      description: "प्रकृति हमारी प्रेरणा का स्रोत है। हम प्रकृति के विभिन्न रूपों - वन, नदी, पर्वत, आकाश - को अपनी रचनाओं में समाहित करते हैं और इसके प्रति सम्मान दर्शाते हैं।"
    },
    {
      id: 4,
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: "सामुदायिक संबंध",
      description: "हम एक ऐसे समुदाय का निर्माण करते हैं जहाँ साहित्य और कला प्रेमी एक-दूसरे के विचारों, कार्यों और रचनाओं से सीख सकें। हमारा मानना है कि सामूहिक प्रयासों से ही संस्कृतिक विकास संभव है।"
    },
    {
      id: 5,
      icon: <MessageCircle className="w-8 h-8 text-pink-500" />,
      title: "मौलिकता और सृजनशीलता",
      description: "हम मौलिक विचारों और सृजनात्मक अभिव्यक्ति को प्रोत्साहित करते हैं। हमारा मानना है कि हर व्यक्ति अपने अंदर एक कलाकार छिपाए हुए है, और हम उस कलाकार को प्रकट होने का अवसर प्रदान करते हैं।"
    },
    {
      id: 6,
      icon: <Globe className="w-8 h-8 text-indigo-500" />,
      title: "परंपरा और आधुनिकता का मिलन",
      description: "हम अपनी सांस्कृतिक जड़ों को संजोते हुए, आधुनिक दृष्टिकोण अपनाते हैं। हमारा लक्ष्य है कि परंपरा और आधुनिकता के बीच एक सुंदर संतुलन स्थापित करना और दोनों को एक साथ आगे बढ़ाना।"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 py-12 px-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_20px_20px,_#ec4899_2px,_transparent_2px)] bg-[length:40px_40px] opacity-5"></div>

      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-4 font-serif">
            हमारा ब्रांड
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-rose-400 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto">
            शेर शराबा की पहचान और मूल्य
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {brandFeatures.map((feature) => (
            <div
              key={feature.id}
              className={`group relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-105 ${
                hoveredCard === feature.id ? 'ring-4 ring-pink-200' : ''
              }`}
              onMouseEnter={() => setHoveredCard(feature.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Pink Left Border */}
              <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-pink-400 to-rose-500"></div>
              
              {/* Content */}
              <div className="p-8">
                {/* Icon Container */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center group-hover:bg-pink-200 transition-colors duration-300">
                    {feature.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-pink-600 mb-4 font-serif">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 leading-relaxed text-base">
                  {feature.description}
                </p>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-pink-300 rounded-full opacity-50"></div>
                <div className="absolute bottom-4 right-6 w-1 h-1 bg-rose-300 rounded-full opacity-50"></div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Section */}
        <div className="mt-20 text-center">
          <div className="flex justify-center items-center space-x-4 mb-8">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-pink-400"></div>
            <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
            <div className="w-16 h-0.5 bg-gradient-to-r from-pink-400 to-rose-400"></div>
            <div className="w-3 h-3 bg-rose-400 rounded-full"></div>
            <div className="w-8 h-0.5 bg-gradient-to-r from-rose-400 to-transparent"></div>
          </div>
          
          <p className="text-gray-600 text-lg italic font-medium">
            "संस्कृति की धरोहर को संजोते हुए, नई पीढ़ी के लिए एक सुंदर कल का निर्माण"
          </p>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-pink-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-12 h-12 bg-rose-200 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-1/2 left-20 w-6 h-6 bg-pink-300 rounded-full opacity-40"></div>
      <div className="absolute bottom-20 left-1/3 w-4 h-4 bg-rose-300 rounded-full opacity-30"></div>
    </div>
  );
};

export default HamaraBrandDesign;