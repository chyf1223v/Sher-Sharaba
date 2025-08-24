import React from "react";

const quote = {
  text: '"हम जीवन का दो बार आस्वाद लेने के लिए लिखते हैं, पल में और पुनर्विचार में"',
  author: "अनाइस निन",
};

const elements = [
  { id: 1, icon: "💧", title: "जल", subtitle: "विचार की तरलता" },
  { id: 2, icon: "🔥", title: "अग्नि", subtitle: "जुनून की तीव्रता" },
  { id: 3, icon: "🌍", title: "पृथ्वी", subtitle: "वास्तविकता में जड़ता" },
  { id: 4, icon: "🌬️", title: "वायु", subtitle: "कल्पना की स्वतंत्रता" },
];

const NatureAndWords = () => {
  return (
    <div className="bg-pink-50 py-12 px-4 md:px-20">
      {/* Quote */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-8 text-center max-w-5xl mx-auto">
        <p className="text-xl md:text-2xl text-gray-800 font-medium italic mb-2">
          {quote.text}
        </p>
        <p className="text-pink-600 font-semibold">{quote.author}</p>
      </div>

      {/* Grid section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {/* Left block - शब्दों का रसायन */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-3 text-gray-800">
            शब्दों का रसायन
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            जैसे रंगों वाला चित्रकार या स्वरों वाला संगीतकार, लेखक शब्दों के
            रसायन के माध्यम से कच्चे अनुभव को समझ के सोने में बदल देता है। हर
            भावम चेतना के कैनवास पर एक ब्रशस्ट्रोक बन जाता है।
          </p>
          <div className="text-3xl text-pink-400">🧪</div>
        </div>

        {/* Right block - प्रकृति के छंद */}
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-gray-800">
              प्रकृति के छंद
            </h2>
            <div className="text-3xl text-pink-400 mb-2">🌿</div>
            <p className="text-gray-600 leading-relaxed mb-4">
              सरसराते पत्तों और बहते झरनों में, प्रकृति अपनी कविता रचती है। आकाश
              और पृथ्वी के बीच का मौन संवाद ऐसे छंद बनाता है जिन्होंने अनादिकाल
              से मानव अभिव्यक्ति को प्रेरित किया है।
            </p>
          </div>
          <div className="flex justify-end mt-4">
            <button className="text-pink-600 font-semibold border-b-2 border-pink-400 hover:text-pink-700 transition">
              परिवेशों की भाषा खोजें →
            </button>
          </div>
        </div>
      </div>

      {/* Element Icons */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {elements.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl text-center shadow hover:shadow-md transition"
          >
            <div className="text-4xl mb-2 text-pink-500">{item.icon}</div>
            <h3 className="text-lg font-semibold text-gray-800">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NatureAndWords;
