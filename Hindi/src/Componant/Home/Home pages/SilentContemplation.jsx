import React, { useState } from "react";

const contemplationData = {
  image:
    "https://i.imgur.com/Kb1gCVz.jpg", // Replace with backend URL later
  title: "शांत चिंतन का क्षण",
  subtitle:
    "लिखित शब्द और प्राकृतिक दुनिया के कोमल पालने में, वह पवित्र स्थान खोजें जहाँ अंतर्दृष्टि खिलती है",
  buttonLabel: "यात्रा का अन्वेषण करें",
};

const cards = [
  {
    id: 1,
    number: "01",
    title: "निरीक्षण",
    text: "जब आप अपने विचारों को शांत करते हैं तो प्रकृति से कौन सी फुसफुसाहट सुनते हैं?",
  },
  {
    id: 2,
    number: "02",
    title: "संग्रह",
    text: "अपने अपने आंतरिक परिदृश्य को आकार देने के लिए सौंदर्य के कौन से अंश एकत्र किए हैं?",
  },
  {
    id: 3,
    number: "03",
    title: "सृजन",
    text: "आप अपने निरीक्षणों को ऐसी अभिव्यक्तियों में कैसे बदल सकते हैं जो दूसरों को पोषित करें?",
  },
];

const SilentContemplation = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="bg-pink-50 py-10 px-4 md:px-20">
      {/* Image Section */}
      <div
        className="relative w-full  rounded-xl overflow-hidden shadow-lg"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
      //     src={contemplationData.image}
           src="sher-19.jpg"
          alt="Contemplation"
          className="w-full h-64 object-cover rounded-xl "
        />
        {/* Hover overlay */}
        {hovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white text-center transition duration-300">
            <h2 className="text-2xl md:text-4xl font-bold mb-2">
              {contemplationData.title}
            </h2>
            <p className="text-sm md:text-lg mb-4 max-w-xl">
              {contemplationData.subtitle}
            </p>
            <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded-full transition">
              {contemplationData.buttonLabel}
            </button>
          </div>
        )}
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-md border border-pink-100 transition-all duration-300"
          >
            <div className="text-pink-600 font-bold text-lg mb-1">
              {card.number}
            </div>
            <h3 className="text-gray-800 font-semibold text-lg mb-2">
              {card.title}
            </h3>
            <p className="text-gray-600">{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SilentContemplation;
