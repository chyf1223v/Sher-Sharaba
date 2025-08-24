import React, { useState } from "react";
import {
  FaQuestionCircle,
  FaPenNib,
  FaBook,
  FaUsers,
  FaTheaterMasks,
} from "react-icons/fa";

const iconData = [
  {
    key: "general",
    label: "सामान्य प्रश्न",
    icon: <FaQuestionCircle />,
    content:
      "शेर शराबा एक साहित्यिक मंच है जहाँ कवि, लेखक और साहित्य प्रेमी अपनी रचनाओं को साझा करते हैं। हमारा उद्देश्य हिंदी साहित्य को बढ़ावा देना और नई प्रतिभाओं को मंच प्रदान करना है।",
  },
  {
    key: "write",
    label: "लेखक से जुड़ें",
    icon: <FaPenNib />,
    content:
      "आप लेखक के रूप में हमारी साइट से जुड़ सकते हैं और अपनी कविताएं, कहानियां और लेख प्रकाशित कर सकते हैं।",
  },
  {
    key: "books",
    label: "पुस्तकें और पत्रिकाएं",
    icon: <FaBook />,
    content:
      "हमारी पत्रिकाओं और पुस्तकों के माध्यम से साहित्य को आगे बढ़ाएं। आप हमारी मासिक पत्रिका का हिस्सा बन सकते हैं।",
  },
  {
    key: "community",
    label: "साहित्यिक समुदाय",
    icon: <FaUsers />,
    content:
      "यह मंच सभी साहित्य प्रेमियों के लिए है जहाँ आप विचार साझा कर सकते हैं और संवाद में भाग ले सकते हैं।",
  },
  {
    key: "events",
    label: "कविता पाठ / कार्यक्रम",
    icon: <FaTheaterMasks />,
    content:
      "आप हमारे आगामी कार्यक्रमों, कविता पाठ और प्रतियोगिताओं में भाग लेकर अपनी प्रतिभा दिखा सकते हैं।",
  },
];

const FaqSection = () => {
  const [activeTab, setActiveTab] = useState("general");
  const current = iconData.find((item) => item.key === activeTab);

  return (
    <div className="bg-[#fff5f1] py-16 px-4">
      <div className="max-w-6xl mx-auto text-center border border-rose-100 rounded-2xl shadow-xl p-8 sm:p-12 transition-all duration-500">
        <h2 className="text-4xl font-bold text-rose-600 mb-2">प्रश्न उत्तर</h2>
        <p className="text-gray-600 mb-12 text-lg">आपकी जिज्ञासाओं के उत्तर</p>

        {/* Icon Row */}
        <div className="flex justify-center gap-6 flex-wrap mb-12">
          {iconData.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`relative text-3xl p-5 rounded-full border-2 transition-all duration-300 transform group
              ${
                activeTab === item.key
                  ? "bg-rose-500 text-white border-rose-500 scale-110 shadow-lg"
                  : "text-rose-600 border-rose-300 hover:bg-white hover:shadow-rose-300 hover:shadow-md"
              }`}
            >
              <span className="group-hover:scale-125 transition-transform duration-300">
                {item.icon}
              </span>

              {/* Popup content on hover */}
              <span
                className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-3 w-40 text-xs bg-white text-gray-700 border border-rose-200 rounded-lg p-2 shadow-xl transition-all duration-500 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 z-50`}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Answer Content Box */}
        <div className="bg-white border border-rose-200 shadow-lg rounded-3xl px-8 py-10 text-left transition-all duration-500 w-full max-w-4xl mx-auto">
          <div className="flex items-start gap-4 mb-4">
            <div className="text-4xl bg-pink-100 border border-rose-400 text-black rounded-2xl p-4 shadow-inner">
              {current?.icon}
            </div>
            <h3 className="text-2xl font-bold text-rose-600">{current?.label}</h3>
          </div>
          <p className="text-gray-700 leading-relaxed text-base">{current?.content}</p>
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
