import React from 'react';

const FamousPoets = () => {
  // Sample data - you can replace this with backend data later
  const poets = [
    {
      id: 1,
      name: "सूर्यकांत त्रिपाठी 'निराला'",
      period: "1896-1961",
      description: "छायावादी कवि निराला जी हिंदी साहित्य के प्रमुख स्तंभों में से एक हैं। उनकी रचनाओं में मुक्त छंद का प्रयोग विशेष रूप से देखने को मिलता है।",
      avatar: "सूर्यकांत त्रिपाठी 'निराला'"
    },
    {
      id: 2,
      name: "महादेवी वर्मा",
      period: "1907-1987",
      description: "आधुनिक हिंदी की सशक्त कवयित्री महादेवी वर्मा को 'आधुनिक मीरा' भी कहा जाता है। उनकी रचनाओं में वेदना और करुणा का स्वर प्रमुख है।",
      avatar: "महादेवी वर्मा"
    },
    {
      id: 3,
      name: "हरिवंश राय बच्चन",
      period: "1907-2003",
      description: "हिंदी के लोकप्रिय कवि हरिवंश राय बच्चन की 'मधुशाला' रचना अत्यंत प्रसिद्ध है। उनकी कविताओं में जीवन के यथार्थ का चित्रण मिलता है।",
      avatar: "हरिवंश राय बच्चन"
    },
    {
      id: 4,
      name: "रामधारी सिंह दिनकर",
      period: "1908-1974",
      description: "राष्ट्रकवि के नाम से प्रसिद्ध दिनकर जी की रचनाओं में राष्ट्रीय भावना और वीर रस का विशेष प्रयोग मिलता है। 'उर्वशी', 'कुरुक्षेत्र' उनकी प्रमुख रचनाएं हैं।",
      avatar: "रामधारी सिंह दिनकर"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4">
            प्रसिद्ध कवि
          </h1>
          <div className="w-24 h-1 bg-rose-600 mx-auto"></div>
        </div>

        {/* Poets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {poets.map((poet) => (
            <div
              key={poet.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-6 border border-rose-100"
            >
              {/* Avatar Circle */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full border-3 border-rose-300 flex items-center justify-center bg-gradient-to-br from-rose-50 to-orange-50">
                  <span className="text-sm font-medium text-rose-700 text-center px-2 leading-tight">
                    {poet.avatar}
                  </span>
                </div>
              </div>

              {/* Poet Info */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-rose-600 mb-2 leading-tight">
                  {poet.name}
                </h3>
                <p className="text-gray-500 font-medium mb-4">
                  {poet.period}
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {poet.description}
                </p>
              </div>

              {/* Decorative element */}
              <div className="flex justify-center mt-6">
                <div className="w-12 h-0.5 bg-gradient-to-r from-rose-300 to-orange-300 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 text-rose-400">
            <div className="w-2 h-2 bg-rose-400 rounded-full"></div>
            <div className="w-3 h-3 bg-rose-400 rounded-full"></div>
            <div className="w-2 h-2 bg-rose-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FamousPoets;