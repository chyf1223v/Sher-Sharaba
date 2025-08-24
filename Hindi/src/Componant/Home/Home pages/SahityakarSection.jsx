import React from "react";

const SahityakarSection = () => {
  return (
    <div className="bg-[#fff5f5] py-16 px-6 sm:px-12 lg:px-24">
      {/* Heading Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">हमारे साहित्यकार</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          भारतीय साहित्य के प्रतिष्ठित लेखकों और कवियों का संग्रह, जिन्होंने हिंदी साहित्य के इतिहास में अमिट छाप छोड़ी है।
          इनकी कलम से निकली कालजयी रचनाएँ आज भी हमें प्रेरित करती हैं।
        </p>
      </div>

      {/* Card Section */}
      <div className="bg-white shadow-xl rounded-3xl overflow-hidden flex flex-col lg:flex-row gap-6">
        {/* Image */}
        <div className="lg:w-1/2 w-full">
          <img
            src="https://via.placeholder.com/600x400?text=SHER+SHARBA" // You can replace this with a dynamic URL from backend
            alt="Sahityakar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6 lg:w-1/2 w-full flex flex-col justify-center">
          {/* Badge */}
          <span className="bg-pink-600 text-white px-4 py-1 rounded-full w-max mb-4 text-sm font-semibold">
            माह के साहित्यकार
          </span>

          {/* Name */}
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            मुंशी प्रेमचंद
          </h3>

          {/* Bio */}
          <p className="text-gray-700 mb-6 leading-relaxed">
            मुंशी प्रेमचंद (जन्म: 31 जुलाई 1880, निधन: 8 अक्टूबर 1936) हिंदी और उर्दू के महानतम कथाकारों में से एक थे।
            'कलम के सिपाही' के नाम से विख्यात, प्रेमचंद ने अपने उपन्यासों और कहानियों में सामाजिक विषमता, ग्रामीण जीवन और मानवीय संवेदनाओं का यथार्थवादी चित्रण किया है।
          </p>

          {/* Quote */}
          <blockquote className="bg-gray-100 border-l-4 border-pink-500 p-4 text-gray-800 italic rounded-md mb-6">
            “साहित्य की सबसे बड़ी विशेषता यह है कि वह हमें आत्म विश्लेषण और आत्मालोचन की प्रेरणा देता है,
            हमारी सोई हुई आत्मा को जगाता है और हमें अपने अहंकार के बजाय मानव जाति के साथ एकात्मता स्थापित करने की प्रेरणा देता है।”
          </blockquote>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap">
            <button className="bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition">
              ✍ रचनाएँ पढ़ें
            </button>
            <button className="border border-pink-600 text-pink-600 px-5 py-2 rounded-full hover:bg-pink-50 transition">
              ➕ और जानें
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SahityakarSection;
