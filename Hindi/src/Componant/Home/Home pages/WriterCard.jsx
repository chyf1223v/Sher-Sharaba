import React, { useEffect, useState } from "react";
// import axios from "axios";

const WritersGrid = () => {
  const [writers, setWriters] = useState([]);

  // 🔁 Static data for now — backend se fetch karna ho to uncomment below
  useEffect(() => {
    // ✅ Replace this with your real API endpoint
    // axios.get('/api/writers').then((res) => setWriters(res.data));
    // For now using static data
    setWriters([
      {
        name: "सूर्यकांत त्रिपाठी 'निराला'",
        label: "छायावाद",
        image:
          "https://images.unsplash.com/photo-1605810230434-7631ac76ecb0?auto=format&fit=crop&w=800&q=80",
        tags: ["कविता", "छायावाद"],
        description:
          "हिंदी साहित्य के प्रमुख छायावादी कवि, जिन्होंने मुक्त छंद को लोकप्रिय बनाया। निराला जी की कविताओं में स्वतंत्रता, विद्रोह और प्रकृति प्रेम का भाव विशेष रूप से दिखाई देता है।",
        quote:
          "तोड़ती पत्थर देखा उसे मैंने इलाहाबाद के पथ पर, वह तरुणी थी, वह सुंदरी थी...",
      },
      {
        name: "महादेवी वर्मा",
        label: "छायावाद",
        image:
          "https://images.unsplash.com/photo-1620303727067-94d41750d45c?auto=format&fit=crop&w=800&q=80",
        tags: ["कविता", "संस्मरण"],
        description:
          "'आधुनिक मीरा' के नाम से प्रसिद्ध, महादेवी जी की रचनाओं में वेदना, करुणा और प्रकृति प्रेम का अद्भुत संगम देखने को मिलता है।",
        quote:
          "बीन भी हूँ मैं तुम्हारी राग भी हूँ मैं, अधर पर होके मौन क्यों रह जाती हूँ।",
      },
      {
        name: "हरिवंश राय बच्चन",
        label: "हालावाद",
        image:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
        tags: ["कविता", "आत्मकथा"],
        description:
          "हालावाद के प्रवर्तक, बच्चन जी की कविताओं में संघर्ष और प्रेरणा की भावना मिलती है। उनकी 'मधुशाला' कृति अत्यंत प्रसिद्ध हुई।",
        quote: "हाल में, हालावाद में, मधुशाला में, मैंने देखी प्रिया आज...",
      },
      {
        name: "मैथिलीशरण गुप्त",
        label: "हिंदी युग",
        image:
          "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=800&q=80",
        tags: ["महाकाव्य", "खंडकाव्य"],
        description:
          "'भारत-भारती' के रचयिता, राष्ट्रकवि मैथिलीशरण गुप्त की रचनाओं में देशभक्ति और ऐतिहासिक पात्रों का चित्रण मिलता है।",
        quote:
          "अवला जीवन हाय! तुम्हारी यही कहानी। आँचल में है दूध और आँखों में पानी।",
      },
    ]);
  }, []);

  return (
    <section className="bg-pink-50 py-10 px-4 sm:px-10 lg:px-20">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        हमारे साहित्यकार
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {writers.map((writer, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            {/* Image with top-right label */}
            <div className="relative">
              <img
                src={writer.image}
                alt={writer.name}
                className="w-full h-56 object-cover"
              />
              <span className="absolute top-2 right-2 bg-pink-600 text-white text-xs px-3 py-1 rounded-full">
                {writer.label}
              </span>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col h-full">
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {writer.name}
              </h3>

              <div className="flex flex-wrap gap-2 mb-2">
                {writer.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                {writer.description}
              </p>

              <blockquote className="text-sm italic bg-pink-50 text-pink-800 p-3 rounded-md mb-3">
                “{writer.quote}”
              </blockquote>

              <a
                href="#"
                className="text-pink-600 text-sm font-semibold hover:underline mt-auto"
              >
                और पढ़ें →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WritersGrid;
