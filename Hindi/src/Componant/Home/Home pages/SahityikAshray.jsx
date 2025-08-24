import React from "react";

const data = [
  {
    id: 1,
    icon: "🎯",
    title: "कथात्मक अन्वेषण",
    description:
      "कहानी-कथन के जटिल ताने-बाने की खोज कीजिए जहाँ भावनाएँ विचारों के परिप्रेक्ष्य से गुँथी हुई हैं, ऐसे संबंध बनाते हुए जो साधारण से परे हैं।",
  },
  {
    id: 2,
    icon: "⚫️",
    title: "काव्यात्मक लय",
    description:
      "सावधानीपूर्वक रचे गए पदों की लय को महसूस करें जो प्राकृतिक दुनिया के अंतर्निहित सामंजस्य को दर्शाते हैं, ऐसे सत्य कहते हुए जो केवल तर्क से व्यक्त नहीं किए जा सकते।",
  },
  {
    id: 3,
    icon: "🎨",
    title: "कलात्मक दृष्टि",
    description:
      "कलात्मक अभिव्यक्ति की दृश्य काव्यता को अपनाएँ जहाँ रंग, आकार और बनावट अनकही भावनाओं और विचारों की भाषा बन जाते हैं।",
  },
];

const SahityikAshray = () => {
  return (
    <div className="bg-pink-50 py-12 px-4 md:px-16 text-center">
      <h2 className="text-4xl font-bold text-pink-700 mb-4">साहित्यिक आश्रय</h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-10">
        जहाँ शब्द संसार बन जाते हैं और वास्तविकता और कल्पना के बीच की सीमाएँ
        काव्यात्मक अभिव्यक्ति की मधुर लय में विलीन हो जाती हैं
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-6 border border-pink-100 hover:shadow-lg transition-all duration-300"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">
              {item.title}
            </h3>
            <p className="text-gray-600">{item.description}</p>
            <div className="w-12 h-1 bg-pink-300 mx-auto mt-4 rounded-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SahityikAshray;
