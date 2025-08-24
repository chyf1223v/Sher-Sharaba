import React from "react";
import { FaFeatherAlt, FaPenFancy, FaMusic, FaBook, FaLandmark, FaLeaf } from "react-icons/fa";

const SherSharabaOfferings = () => {
  const services = [
    {
      title: "काव्य संग्रह",
      icon: <FaFeatherAlt className="text-pink-600 text-3xl mb-2" />,
      description:
        "विविध परंपराओं से क्लासिक और समकालीन कविता का सजीव संग्रह, जिसे आपकी समझ को समृद्ध करने के लिए सांस्कृतिक और ऐतिहासिक संदर्भ के साथ व्याख्यायित किया गया है।",
    },
    {
      title: "रचनात्मक कार्यशालाएँ",
      icon: <FaPenFancy className="text-pink-600 text-3xl mb-2" />,
      description:
        "वर्चुअल सम्मलेन जहाँ इक्कठे कवि दुनियाभर के साहित्यिक मार्गदर्शन में सीख सकते हैं, सहयोग कर सकते हैं, और अपने शिल्प को परिष्कृत कर सकते हैं।",
    },
    {
      title: "स्पोकन वर्ड",
      icon: <FaMusic className="text-pink-600 text-3xl mb-2" />,
      description:
        "ऑडियो प्रस्तुतियाँ जो लिखित छंदों में जीवन फूंकती हैं, उच्च स्वर, भावना और रचनात्मकता के साथ।",
    },
    {
      title: "साहित्यिक पत्रिकाएँ",
      icon: <FaBook className="text-pink-600 text-3xl mb-2" />,
      description:
        "मौसमी प्रकाशन जिनमें स्थापित और उभरते कवि दोनों शामिल हैं, जो साहित्यिक चर्चा और समकालीन कविता को साझा मंच देते हैं।",
    },
    {
      title: "सांस्कृतिक अन्वेषण",
      icon: <FaLandmark className="text-pink-600 text-3xl mb-2" />,
      description:
        "काव्य परंपराओं में गहराई से खोज, जिससे सामाजिक मूल्यों, ऐतिहासिक धरोहरों और दर्शनिक दृष्टिकोणों की व्याख्या होती है।",
    },
    {
      title: "प्रकृति और कविता",
      icon: <FaLeaf className="text-pink-600 text-3xl mb-2" />,
      description:
        "प्राकृतिक सौंदर्य और मानवीय भावना के समन्वय को अभिव्यक्त करती विशेष कविताओं और संकलनों की प्रस्तुति।",
    },
  ];

  return (
    <div className="bg-pink-50 py-16 px-4 md:px-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-700 mb-2">
          हम क्या प्रदान करते हैं
        </h2>
        <p className="text-gray-700 text-lg">
          उन अनगिनत तरीकों की खोज करें जिनसे शेर शराबा कविता और साहित्य को जीवंत बनाता है
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition duration-300 text-center"
          >
            <div className="flex justify-center">{service.icon}</div>
            <h3 className="text-xl font-semibold text-orange-700 my-2">
              {service.title}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SherSharabaOfferings;
