import React, { useState } from "react";

const filters = ["आदिकाल", "भक्तिकाल", "रीतिकाल", "आधुनिक काल"];

const kaalDescription = {
  "आदिकाल": {
    title: "आदिकाल (950-1375)",
    description:
      "आदिकाल हिंदी साहित्य का प्रथम काल है, जिसे वीरगाथा काल भी कहा जाता है। इस काल में mostly धर्म और शौर्य की रचनाएँ थीं। चंदवरदाई, जैन कवि, जगनिक आदि प्रमुख हैं।",
  },
  "भक्तिकाल": {
    title: "भक्तिकाल (1375-1700)",
    description:
      "भक्तिकाल में भक्ति आंदोलन के कवियों ने ईश्वर भक्ति, सामाजिक सुधार और आत्मा की मुक्ति पर जोर दिया। तुलसीदास, कबीर, सूरदास आदि मुख्य हैं।",
  },
  "रीतिकाल": {
    title: "रीतिकाल (1700-1900)",
    description:
      "रीतिकाल में श्रृंगारिक और नायिका-भेद विषयों पर कविताएँ हुईं। इस काल में दरबारी कवियों का प्रभाव रहा। बिहारी, घनानंद, देव आदि प्रमुख हैं।",
  },
  "आधुनिक काल": {
    title: "आधुनिक काल (1900-वर्तमान)",
    description:
      "आधुनिक काल में देशभक्ति, सामाजिक बदलाव, प्रगतिशीलता और नारीवाद जैसे विषयों की प्रमुखता रही। प्रेमचंद, महादेवी वर्मा, अज्ञेय, बच्चन आदि प्रमुख लेखक हैं।",
  },
};

const poetsData = {
  "आदिकाल": [
    {
      name: "अनुपमा सिन्हा",
      desc: "प्रकृति प्रेमी कवियत्री जिनकी रचनाएँ प्राकृतिक सौंदर्य और मानवीय संवेदनाओं को दर्शाती हैं।",
      tags: ["प्रकृति काव्य", "छंद मुक्त"],
      quote:
        "धरती की गोद में बैठकर, आकाश को छूने की चाह, यही तो प्रकृति का वरदान है।",
      image: "/poet.jpg",
    },
    {
      name: "चंदवरदाई",
      desc: "पृथ्वीराज रासो के रचयिता, वीरगाथा काल के मुख्य कवि।",
      tags: ["वीर रस", "ऐतिहासिक"],
      quote:
        "रण में जो कभी न डिगे, वही सच्चा योद्धा कहलाए।",
      image: "/poet2.jpg",
    },
  ],
  "भक्तिकाल": [
    {
      name: "तुलसीदास",
      desc: "रामचरितमानस के रचयिता, श्रीराम भक्ति के महान कवि।",
      tags: ["राम भक्ति", "छंदबद्ध"],
      quote: "बिनु हरि कृपा मिलहि नहि संता।",
      image: "/poet3.jpg",
    },
    {
      name: "कबीर",
      desc: "निर्गुण भक्ति के प्रवर्तक, समाज सुधारक और दोहाकार।",
      tags: ["निर्गुण भक्ति", "दोहा"],
      quote: "पोथी पढ़-पढ़ जग मुआ, पंडित भया न कोय।",
      image: "/poet4.jpg",
    },
  ],
  "रीतिकाल": [
    {
      name: "बिहारी",
      desc: "बिहारी सतसई के रचयिता, नायिका भेद के चित्रण में दक्ष।",
      tags: ["श्रृंगार रस", "सतसई"],
      quote: "सरस बिरस मन मधु सुधा, सौं करि रसना चाख।",
      image: "/poet5.jpg",
    },
  ],
  "आधुनिक काल": [
    {
      name: "महादेवी वर्मा",
      desc: "छायावाद की प्रमुख कवियत्री, नारी संवेदना की स्वर।",
      tags: ["छायावाद", "नारी विमर्श"],
      quote: "मैं नीर भरी दुख की बदली।",
      image: "/poet6.jpg",
    },
    {
      name: "हरिवंश राय बच्चन",
      desc: "मधुशाला के रचयिता, भावनात्मक काव्यशैली के जनक।",
      tags: ["प्रगतिशील", "मधुशाला"],
      quote: "मृदु भावों के अंगूरों की आज बना लाया हाला।",
      image: "/poet7.jpg",
    },
  ],
};

const SahityaKaal = () => {
  const [activeFilter, setActiveFilter] = useState("आदिकाल");

  return (
    <div className="bg-rose-50 py-10 px-4">
      <h2 className="text-center text-3xl font-bold text-rose-600 mb-2">
        हिंदी साहित्य के काल
      </h2>
      <p className="text-center text-gray-700 max-w-3xl mx-auto mb-6">
        हिंदी साहित्य की समृद्ध परंपरा और इसके विभिन्न कालों को जानिए। आदिकाल से लेकर आधुनिक काल तक की यात्रा में साहित्य के विविध रूपों और कवियों का अनुभव करें।
      </p>

      {/* Filters */}
      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 text-sm font-semibold rounded-full transition ${
              activeFilter === filter
                ? "bg-rose-600 text-white"
                : "bg-white border border-rose-400 text-rose-600 hover:bg-rose-100"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Description */}
      <div className="bg-white border-l-4 border-rose-600 p-4 rounded mb-10 max-w-4xl mx-auto">
        <h3 className="text-lg font-semibold text-rose-700">
          {kaalDescription[activeFilter].title}
        </h3>
        <p className="text-sm text-gray-700">
          {kaalDescription[activeFilter].description}
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {poetsData[activeFilter]?.map((poet, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-xl shadow border border-rose-100"
          >
            <img
              src={poet.image}
              alt="कवि चित्र"
              className="w-24 h-24 rounded-full object-cover border-2 border-rose-300 mx-auto"
            />
            <h3 className="text-center text-xl font-bold text-rose-700 mt-4">
              {poet.name}
            </h3>
            <p className="text-center text-gray-600 text-sm mt-1">
              {poet.desc}
            </p>

            <div className="flex justify-center gap-2 flex-wrap mt-3">
              {poet.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 text-sm italic text-center text-rose-800 bg-rose-50 border border-rose-200 p-3 rounded">
              “{poet.quote}”
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SahityaKaal;
