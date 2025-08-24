import React, { useEffect, useState } from "react";
import {
  FaPenNib,
  FaFileAlt,
  FaTheaterMasks,
  FaNewspaper,
  FaPencilAlt,
  FaHandsHelping,
} from "react-icons/fa";

const iconMap = {
  "लेखक बनें": FaPenNib,
  "अपनी रचना प्रकाशित करें": FaFileAlt,
  "कार्यक्रमों में भाग लें": FaTheaterMasks,
  "पत्रिका में योगदान": FaNewspaper,
  "लेख लिखें": FaPencilAlt,
  "समुदाय का समर्थन करें": FaHandsHelping,
};

const JoinUsSection = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const demoCards = [
      {
        title: "लेखक बनें",
        description:
          "अपनी रचनात्मक यात्रा शुरू करें। हमारे साथ जुड़कर एक सफल लेखक बनने की राह पर आगे बढ़ें और अपनी प्रतिभा को दुनिया के सामने लाएं।",
        buttonText: "आज ही शुरू करें",
      },
      {
        title: "अपनी रचना प्रकाशित करें",
        description:
          "अपनी कविताएं, कहानियां और लेख हमारे प्लेटफॉर्म पर प्रकाशित करें। हज़ारों पाठकों तक अपनी बात पहुँचाएं और साहित्य जगत में अपनी पहचान बनाएं।",
        buttonText: "रचना सबमिट करें",
      },
      {
        title: "कार्यक्रमों में भाग लें",
        description:
          "हमारी साहित्यिक गतिविधियों, कविता पाठ और प्रतियोगिताओं में भाग लें। अपने हुनर को निखारें और नए साहित्यकारों से मिलें।",
        buttonText: "कार्यक्रम देखें",
      },
      {
        title: "पत्रिका में योगदान",
        description:
          "हमारी मासिक साहित्यिक पत्रिका के लिए लिखें। विभिन्न विषयों पर अपने विचार व्यक्त करें और पाठकों के साथ अपने अनुभव साझा करें।",
        buttonText: "पत्रिका देखें",
      },
      {
        title: "लेख लिखें",
        description:
          "विभिन्न सामाजिक, राजनीतिक और साहित्यिक विषयों पर अपने विचारात्मक लेख लिखें। समाजसेवात्मक मुद्दों पर अपनी राय प्रकट करें और बौद्धिक चर्चा में भाग लें।",
        buttonText: "लेख लिखें",
      },
      {
        title: "समुदाय का समर्थन करें",
        description:
          "नए लेखकों का मार्गदर्शन करें, उनकी रचनाओं पर रचनात्मक टिप्पणियाँ करें और साहित्यिक समुदाय को मजबूत बनाने में योगदान दें।",
        buttonText: "समुदाय से जुड़ें",
      },
    ];

    setCards(demoCards);
    setLoading(false);
  }, []);

  return (
    <div className="bg-[#fff5f1] py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-rose-600 mb-2">
          हमारा हिस्सा बनें
        </h2>
        <p className="text-gray-600 mb-10 text-lg">
          साहित्य जगत में अपना योगदान दें
        </p>

        {loading ? (
          <p className="text-gray-400">लोड हो रहा है...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card, idx) => {
              const IconComponent = iconMap[card.title] || FaPenNib;

              return (
                <div
                  key={idx}
                  className="group bg-white rounded-2xl p-6 text-center border border-rose-100 shadow-md hover:shadow-xl hover:border-rose-300 transition-all duration-300"
                >
                  <div className="flex justify-center items-center mb-4 transform transition-transform duration-500 group-hover:rotate-12">
                    <IconComponent size={36} className="text-yellow-600 group-hover:text-rose-600" />
                  </div>

                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {card.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                    {card.description}
                  </p>

                  <button className="bg-rose-600 group-hover:bg-yellow-600 text-white px-5 py-2 rounded-full text-sm transition-colors duration-300">
                    {card.buttonText}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default JoinUsSection;
