import React, { useState } from "react";

const HindiLearningSection = () => {
  const [level, setLevel] = useState("शुरुआती");

  const resources = [
    {
      title: "शब्द संग्रह",
      desc: "रोज़मर्रा के उपयोग में आने वाले 1000+ हिंदी शब्दों का संग्रह",
      action: "डाउनलोड करें",
    },
    {
      title: "वीडियो पाठ",
      desc: "हिंदी व्याकरण और उच्चारण पर विशेष वीडियो पाठ",
      action: "देखें",
    },
    {
      title: "हिंदी पॉडकास्ट",
      desc: "हिंदी साहित्य और भाषा पर रोचक पॉडकास्ट श्रृंखला",
      action: "सुनें",
    },
    {
      title: "अभ्यास पत्र",
      desc: "हिंदी भाषा के विभिन्न स्तरों के लिए अभ्यास पत्र",
      action: "प्राप्त करें",
    },
  ];

  const levels = ["शुरुआती", "मध्यम", "उन्नत"];

  const handleAction = (action) => {
    alert(`${action} क्लिक किया गया!`);
  };

  return (
    <section className="py-14 px-4 md:px-16 bg-pink-50 text-center">
      {/* Header */}
      <h2 className="text-2xl md:text-3xl font-bold text-rose-700 mb-2 border-l-4 border-rose-400 pl-4 text-left">
        हिंदी सीखें
      </h2>
      <p className="text-gray-600 max-w-3xl mx-auto mb-10">
        हिंदी भाषा सीखने और अपने शब्द भंडार को बढ़ाने के लिए उपयोगी संसाधन
      </p>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {resources.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all text-center"
          >
            <h3 className="text-xl font-bold text-rose-700 mb-3">{item.title}</h3>
            <p className="text-gray-700 text-sm mb-6">{item.desc}</p>
            <button
              onClick={() => handleAction(item.action)}
              className="text-rose-600 font-semibold hover:underline"
            >
              {item.action}
            </button>
          </div>
        ))}
      </div>

      {/* Level Selector */}
      <div className="bg-white py-6 px-4 rounded-xl shadow-md max-w-3xl mx-auto">
        <h4 className="text-xl font-bold text-rose-700 mb-4">अपना स्तर चुनें</h4>
        <div className="flex justify-center gap-4 flex-wrap">
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevel(lvl)}
              className={`border-2 rounded-full px-6 py-2 font-medium transition-all ${
                level === lvl
                  ? "bg-rose-100 text-rose-700 border-rose-500"
                  : "text-rose-500 border-rose-200 hover:bg-rose-50"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HindiLearningSection;
