import React from "react";

// Demo data
const poems = [
  {
    title: "विरह का सावन",
    lines: [
      "सिहरन बरसता सावन",
      "विरह की आग में सुलगती मैं",
      "हर बूँद में तुम्हारी याद",
      "हर हरी पत्ती पर तुम्हारा नाम",
    ],
    image: "https://via.placeholder.com/400x200?text=सावन", // replace with real
    author: "महादेवी वर्मा",
  },
  {
    title: "चांदनी का विरह",
    lines: [
      "चाँद की रोशनी भी आज उदास है",
      "शायद वह भी किसी के विरह में तड़प रहा है",
      "सितारों से पूछता है हर रात",
      "मेरी प्रिया कहाँ है?",
    ],
    image: "https://via.placeholder.com/400x200?text=चांदनी", // replace with real
    author: "सुमित्रानंदन पंत",
  },
  {
    title: "अनकहे शब्द",
    lines: [
      "विरह के इन क्षणों में",
      "मैंने लिखे हैं कई पत्र",
      "पर कभी भेजे नहीं",
      "क्योंकि शब्द काफी नहीं थे",
    ],
    image: "https://via.placeholder.com/400x200?text=पत्तियाँ", // replace with real
    author: "हरिवंश राय बच्चन",
  },
];

const InspiredPoems = () => {
  return (
    <section className="bg-pink-50 py-12 px-4 md:px-12">
      <h2 className="text-2xl md:text-3xl font-bold text-rose-700 mb-8 border-l-4 border-rose-400 pl-4">
        इस शब्द से प्रेरित कविताएँ
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {poems.map((poem, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all"
          >
            <img
              src={poem.image}
              alt={poem.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-rose-700 mb-2">
                {poem.title}
              </h3>
              <div className="text-gray-700 text-sm space-y-1">
                {poem.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <hr className="my-4" />
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3813/3813333.png"
                  alt="icon"
                  className="w-5 h-5"
                />
                <span>{poem.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InspiredPoems;
