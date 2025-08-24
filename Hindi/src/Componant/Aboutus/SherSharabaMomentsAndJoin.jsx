import React from "react";

const SherSharabaMomentsAndJoin = () => {
  const imagePaths = [
    "/images/moments/moment1.jpg",
    "/images/moments/moment2.jpg",
    "/images/moments/moment3.jpg",
    "/images/moments/moment4.jpg",
  ];

  return (
    <div className="bg-pink-50 px-4 md:px-16 pt-12 pb-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-700 mb-2">
          काव्यात्मक क्षण
        </h2>
        <p className="text-gray-700 text-lg">
          हमारे साहित्यिक समारोहों और प्रेरणाओं की झलक
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {imagePaths.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`moment-${index + 1}`}
            className="w-64 h-64 object-cover rounded-lg shadow"
          />
        ))}
      </div>

      <div className="bg-rose-600 text-white rounded-xl py-12 px-6 text-center max-w-4xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          हमारी साहित्यिक यात्रा में शामिल हों
        </h3>
        <p className="text-lg mb-6">
          कविता प्रेमियों, लेखकों और स्वप्नदर्शियों के हमारे बढ़ते समुदाय का हिस्सा बनें। संकलित संग्रह,
          कार्यक्रम आमंत्रण और अपनी स्वयं की रचनात्मक आवाज़ साझा करने के अवसर प्राप्त करने के लिए सदस्यता लें।
        </p>
        <button className="bg-white text-rose-600 font-semibold py-2 px-6 rounded-full shadow hover:bg-rose-100 transition">
          अभी सदस्यता लें
        </button>
      </div>
    </div>
  );
};

export default SherSharabaMomentsAndJoin;
