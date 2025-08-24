import React, { useState, useEffect } from 'react';
import { Calendar, Star, Users, BookOpen, Trophy, Target } from 'lucide-react';

const HamariYatraTimeline = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());

  const timelineData = [
    {
      year: "2018",
      title: "प्रारंभिक कदम",
      description: "हमने कविता और साहित्य के क्षेत्र में अपने पैर की एक छोटी शुरुआत की। कुछ साल पहले हिंदी साहित्य में पहली बार अपनी कविताओं और शायरी को प्रकाशित करने का निर्णय लिया।",
      icon: <BookOpen className="w-6 h-6" />,
      side: "left"
    },
    {
      year: "2019",
      title: "समुदाय का निर्माण",
      description: "शेर और हमारे साथ जुड़ने वाले कविगण, जो देश कोने और कविता का एक समुदाय बनाने का निर्णय लिया। विभिन्न भाषी रचनाकारों से हमारी पहचान हुई समुदाय मिला।",
      icon: <Users className="w-6 h-6" />,
      side: "right"
    },
    {
      year: "2020",
      title: "विस्तार और परिवर्तन",
      description: "कोविड काल में भी हमने अपनी दूरी को महसूस किया। हमने अपने दिल की गहराइयों से विकसित जगी रुचि और डिजिटल माध्यम के साध्यम से अधिक लोगों तक पहुंचे।",
      icon: <Star className="w-6 h-6" />,
      side: "left"
    },
    {
      year: "2022",
      title: "शेर शराबा का जन्म",
      description: "हमारे प्रयासों से एक प्रभावी रूप और वेबसाइट रूप दिया - एक ऐसा मंच भी भारतीय साहित्य, कला और संस्कृति के लिए समर्पित है।",
      icon: <Trophy className="w-6 h-6" />,
      side: "right"
    },
    {
      year: "2023",
      title: "नए आयाम",
      description: "हमने कविता संग्रह, काव्य गोष्ठियों और कला प्रदर्शनियों के माध्यम से अपनी पहुंच का विस्तार किया। विभिन्न भारतीय साहित्य और कला के क्षेत्र में नई अवधारणाएं आगे।",
      icon: <Calendar className="w-6 h-6" />,
      side: "left"
    },
    {
      year: "2025",
      title: "वर्तमान",
      description: "आज, शेर शराबा कविता, साहित्य और कला के क्षेत्र में एक स्थापित नाम है, जो भारतीय संस्कृति की समृद्ध विरासत को आगे बढ़ाने के लिए समर्पित है।",
      icon: <Target className="w-6 h-6" />,
      side: "right"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 py-16 px-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20px 20px, #ec4899 2px, transparent 2px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-6 font-serif">
            हमारी यात्रा
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-rose-400 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-3xl mx-auto">
            शेर शराबा की कहानी और कला के क्षेत्र में समर्पित यात्रा
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-300 via-rose-400 to-pink-500"></div>

          {/* Timeline Items */}
          <div className="space-y-16">
            {timelineData.map((item, index) => (
              <div
                key={index}
                id={`timeline-${index}`}
                className={`timeline-item flex items-center justify-center relative transition-all duration-1000 ${
                  visibleItems.has(`timeline-${index}`) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
              >
                {/* Year Badge */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    {item.year}
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-pink-500 rounded-full border-4 border-white shadow-lg z-10 mt-12"></div>

                {/* Content Card */}
                <div className={`w-full max-w-md ${
                  item.side === 'left' 
                    ? 'mr-auto pr-8 md:pr-16' 
                    : 'ml-auto pl-8 md:pl-16'
                } mt-16`}>
                  <div className={`bg-white rounded-2xl shadow-xl p-8 relative group hover:shadow-2xl transition-all duration-300 ${
                    item.side === 'left' 
                      ? 'border-l-4 border-pink-400' 
                      : 'border-r-4 border-pink-400'
                  }`}>
                    {/* Icon */}
                    <div className={`absolute -top-4 ${
                      item.side === 'left' ? 'left-6' : 'right-6'
                    } w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {item.icon}
                    </div>

                    {/* Content */}
                    <div className="pt-6">
                      <h3 className="text-2xl font-bold text-pink-600 mb-4 font-serif">
                        {item.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed text-base">
                        {item.description}
                      </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className={`absolute top-6 ${
                      item.side === 'left' ? 'right-4' : 'left-4'
                    } w-2 h-2 bg-pink-300 rounded-full opacity-50`}></div>
                    <div className={`absolute bottom-4 ${
                      item.side === 'left' ? 'right-6' : 'left-6'
                    } w-1 h-1 bg-rose-300 rounded-full opacity-50`}></div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 opacity-0 group-hover:opacity-30 transition-opacity duration-300 rounded-2xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-24 text-center">
          <div className="flex justify-center items-center space-x-4 mb-8">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-pink-400"></div>
            <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
            <div className="w-24 h-0.5 bg-gradient-to-r from-pink-400 to-rose-400"></div>
            <div className="w-3 h-3 bg-rose-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <div className="w-12 h-0.5 bg-gradient-to-r from-rose-400 to-transparent"></div>
          </div>
          
          <p className="text-gray-600 text-lg italic font-medium max-w-2xl mx-auto">
            "हर कदम पर सीखते हुए, हर पल को संजोते हुए, हमारी यात्रा जारी है..."
          </p>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-32 left-10 w-16 h-16 border-2 border-pink-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-40 right-20 w-10 h-10 bg-rose-200 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-2/3 left-16 w-6 h-6 bg-pink-300 rounded-full opacity-40"></div>
      <div className="absolute bottom-32 left-1/4 w-4 h-4 bg-rose-300 rounded-full opacity-30"></div>
    </div>
  );
};

export default HamariYatraTimeline;