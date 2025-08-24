import React from 'react';

const Kavya = () => {
  // Placeholder data – future mein API se aayega
  const seasonalPoetry = {
    icon: "🍁",
    title: "शरद",
    quote: `"लाल पत्ते शाखाओं से गिरते हैं,\nकहानियां बूँदें और सोने में लिखी हैं,\nहर पता गिरने का एक छंद है,\nरहस्य फुसफुसाते जैसे दिन ठंडे होते हैं।"`
  };

  const inspirationElements = ["पर्वत", "नदियाँ", "तारे", "फूल"];

  return (
    <div className="bg-[#fdf4ee] py-12 px-4 text-center">
      <h2 className="text-4xl font-bold text-pink-700">प्रकृति में काव्य</h2>
      <div className="w-40 h-[1px] bg-pink-500 mx-auto mt-2 mb-4"></div>
      <p className="text-gray-700 max-w-2xl mx-auto mb-12">
        जहाँ शब्द खिलते हैं और छंद नदियों की तरह बहते हैं, मानवता और प्रकृति के बीच अनंत नृत्य को समेटते हुए
      </p>

      <div className="flex flex-col lg:flex-row justify-center gap-8 max-w-6xl mx-auto">
        {/* Left: ऋतु आधारित काव्य */}
        <div className="bg-white rounded-xl shadow-md p-6 flex-1">
          <h3 className="text-xl font-semibold mb-2">ऋतुओं के माध्यम से काव्य</h3>
          <div className="w-20 h-[2px] bg-pink-300 mx-auto mb-4"></div>
          <div className="text-4xl mb-2">{seasonalPoetry.icon}</div>
          <h4 className="text-lg font-bold mb-4">{seasonalPoetry.title}</h4>
          <div className="bg-[#fbeee9] rounded-md p-4 text-gray-700 border-l-4 border-pink-400 text-sm whitespace-pre-line">
            {seasonalPoetry.quote}
          </div>

          {/* Slider dots (static for now) */}
          <div className="flex justify-center mt-4 gap-2">
            <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
            <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
            <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
          </div>
        </div>

        {/* Right: प्रेरणा अनुभूति */}
        <div className="bg-white rounded-xl shadow-md p-6 flex-1">
          <h3 className="text-xl font-semibold mb-2">प्रेरणा की फुसफुसाहट</h3>
          <div className="text-gray-700 italic mb-4">
            <span>“कविता शक्तिशाली भावनाओं का सहज प्रवाह है। यह शांति में याद की गई भावना से उत्पन्न होती है।”</span>
            <br />
            <span className="text-right block mt-2">— विलियम वर्ड्सवर्थ</span>
          </div>

          {/* Nature Options */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {inspirationElements.map((elem, idx) => (
              <button
                key={idx}
                className="bg-[#fde8e4] hover:bg-pink-100 transition px-4 py-2 rounded-full text-pink-700 font-medium"
              >
                {elem}
              </button>
            ))}
          </div>

          {/* Call to Action */}
          <button className="bg-[#fde8e4] hover:bg-pink-100 text-pink-700 font-semibold px-6 py-2 rounded-lg transition flex items-center gap-2 mx-auto">
            अपनी प्रेरणा पाएँ
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Kavya;
