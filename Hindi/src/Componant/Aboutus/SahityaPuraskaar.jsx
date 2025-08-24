import React from "react";
import { FaAward } from "react-icons/fa";

const awards = [
  {
    name: "ज्ञानपीठ पुरस्कार",
    year: 1961,
    desc: "भारतीय साहित्य का सर्वोच्च सम्मान, जो किसी भारतीय भाषा में उत्कृष्ट साहित्यिक कृति के लिए प्रदान किया जाता है।",
    amount: "₹11 लाख",
    main: true,
  },
  {
    name: "साहित्य अकादमी पुरस्कार",
    year: 1954,
    desc: "भारतीय भाषाओं में प्रकाशित उत्कृष्ट साहित्यिक कृतियों को प्रमाणित करने वाला प्रतिष्ठित पुरस्कार।",
    amount: "₹1 लाख",
  },
  {
    name: "व्यास सम्मान",
    year: 1991,
    desc: "के. के. बिड़ला फाउंडेशन द्वारा हिंदी साहित्य की उत्कृष्ट कृति के लिए प्रदान किया जाने वाला सम्मान।",
    amount: "₹4 लाख",
  },
  {
    name: "भारतीय ज्ञानपीठ नवलेखन पुरस्कार",
    year: 2005,
    desc: "35 वर्ष से कम आयु के युवा लेखकों की उत्कृष्ट कृतियों को प्रोत्साहित करने वाला पुरस्कार।",
    amount: "₹2.5 लाख",
  },
  {
    name: "सरस्वती सम्मान",
    year: 1991,
    desc: "भारतीय साहित्य की मौलिक उत्कृष्ट कृतियों के लिए के. के. बिड़ला फाउंडेशन द्वारा दिया जाता है।",
    amount: "₹15 लाख",
  },
];

const SahityaPuraskaar = () => {
  return (
    <div className="bg-rose-50 py-12 px-4">
      <h2 className="text-center text-3xl font-bold text-rose-600 mb-2">
        साहित्य पुरस्कार
      </h2>
      <p className="text-center text-gray-700 mb-6">
        हिंदी साहित्य के गौरवशाली सम्मान
      </p>

      <div className="max-w-6xl mx-auto">
        {/* Highlighted Award */}
        {awards
          .filter((award) => award.main)
          .map((award, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-rose-300 p-6 rounded-xl mb-10 flex flex-col items-center text-center shadow-sm"
            >
              <FaAward className="text-rose-500 text-4xl mb-3" />
              <h3 className="text-xl font-semibold text-rose-700 mb-1">
                {award.name}
              </h3>
              <p className="text-gray-700 text-sm max-w-xl">{award.desc}</p>
              <div className="mt-4 flex justify-between w-full text-sm text-gray-600 px-4">
                <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full">
                  स्थापना: {award.year}
                </span>
                <span className="text-right font-bold text-rose-800">
                  {award.amount}
                </span>
              </div>
            </div>
          ))}

        {/* Other Awards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards
            .filter((award) => !award.main)
            .map((award, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow border border-rose-100 p-5 flex flex-col items-center text-center"
              >
                <FaAward className="text-rose-400 text-3xl mb-2" />
                <h4 className="font-semibold text-gray-800 text-lg mb-1">
                  {award.name}
                </h4>
                <p className="text-sm text-gray-600 mb-3">{award.desc}</p>
                <div className="flex justify-between w-full text-sm text-gray-600 px-2">
                  <span className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">
                    स्थापना: {award.year}
                  </span>
                  <span className="text-right font-semibold text-rose-600">
                    {award.amount}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default SahityaPuraskaar;
// 