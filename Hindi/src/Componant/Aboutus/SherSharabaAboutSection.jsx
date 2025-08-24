import React from "react";

const SherSharabaAboutSection = () => {
  return (
    <div className="bg-pink-50 py-10 px-4 md:px-16 space-y-16">
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden max-w-6xl mx-auto shadow-md">
        <img
          src="/path-to-your-background-image.jpg"
          alt="Background"
          className="w-full h-[400px] object-cover md:object-center"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            शेर शराबा के बारे में
          </h1>
          <p className="text-lg md:text-xl italic">
            शब्दों का वह आश्रय जहाँ वे आत्मा के साथ नृत्य करते हैं
          </p>
        </div>
      </div>

      {/* Vision, Mission, Philosophy Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Vision */}
        <div className="bg-white rounded-lg p-6 shadow">
          <h2 className="text-2xl font-bold text-pink-700 mb-4">हमारी दृष्टि</h2>
          <p className="text-gray-800 mb-4">
            शेर शराबा एक ऐसे विश्व की कल्पना करता है जहाँ कविता सीमाओं से परे हो, जहाँ छंद संस्कृतियाँ, भावनाओं और अनुभवों को मानवीय संबंधों के एक ताने-बाने में बुनते हैं। हमें शब्दों की रूपांतरणकारी शक्ति में विश्वास है – उनकी क्षमता में जो ऊर्जा करती है, प्रेरित करती है, चुनौती देती है, और एकजुट करती है।
          </p>
          <p className="text-gray-800">
            शब्‍दों की पंक्तियों पर ओस की बूँदों की तरह, हम दुनिया भर से काव्यात्मक अभिव्यक्तियों का सार इकट्ठा करना चाहते हैं, ताकि आने वाली पीढ़ियों के लिए उनकी चमक को संरक्षित किया जा सके।
          </p>
        </div>

        {/* Philosophy */}
        <div className="bg-orange-50 rounded-lg p-6 shadow">
          <h2 className="text-2xl font-bold text-pink-700 mb-4">हमारा दर्शन</h2>
          <p className="text-gray-800 mb-4">
            शेर शराबा में, हमारा मानना है कि कविता केवल एक कला रूप नहीं है, बल्कि दुनिया का अनुभव करने का एक तरीका है। यह आत्मा को भाषा देती है, जो वह दर्शा करती है जिसे साधारण शब्द नहीं पकड़ सकते।
          </p>
          <blockquote className="italic text-pink-900 border-l-4 border-pink-600 pl-4 mb-4">
            "हम कविता को इसलिए नहीं पढ़ते और लिखते क्योंकि यह सुंदर है। हम कविता इसलिए पढ़ते और लिखते हैं क्योंकि हम मानव जाति के सदस्य हैं। और मानव जाति जुनून से भरी है।"
          </blockquote>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li><strong>प्रामाणिकता</strong> – प्रत्येक कवि की सच्ची आवाज़ और इरादे का सम्मान करना</li>
            <li><strong>विविधता</strong> – संस्कृतियों में काव्य परंपराओं के कैलाइडोस्कोप को अपनाना</li>
            <li><strong>सुलभता</strong> – कविता की सुंदरता को सभी के लिए उपलब्ध कराना</li>
          </ul>
          <p className="text-gray-800 mt-4">
            एक उद्यान की तरह जहाँ विभिन्न फूल अपने समय और तरीके से खिलते हैं, हम एक ऐसा स्थान बनाते हैं जहाँ विविध काव्य रूप एक साथ फल-फूल सकें, काव्यात्मक सामूहिक परिप्रेक्ष्य में सुंदरता में योगदान देता है।
          </p>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-lg p-6 shadow md:col-span-2">
          <h2 className="text-2xl font-bold text-pink-700 mb-4">हमारा उद्देश्य</h2>
          <p className="text-gray-800">
            हमारा उद्देश्य काव्य प्रेमियों और साहित्य उत्साही लोगों के लिए एक अद्वुत आश्रय बनाना है – एक ऐसा डिजिटल संरचना जहाँ काव्यात्मक अभिव्यक्ति की प्राचीन कला समकालीन पहुँच से मिलती है।
          </p>
          <p className="text-gray-800 mt-4">
            हम विविध काव्य परंपराओं का संकलन और सम्मान करते हैं, उभरती आवाज़ों का पोषण करते हैं, और एक ऐसे समुदाय का निर्माण करते हैं जहाँ शब्दों का लयबद्ध प्रवाह मानवीयता के साझा अनुभवों की धड़कन के साथ गूंजता है।
          </p>
        </div>
      </div>
    </div>
  );
};

export default SherSharabaAboutSection;
