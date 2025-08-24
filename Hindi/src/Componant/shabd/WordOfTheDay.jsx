// components/WordOfTheDay.jsx
import React from "react";

const wordData = {
  date: "5 जुलाई, 2025",
  word: "विरह",
  pronunciation: "virah",
  type: "संज्ञा (Noun)",
  meaning: "प्रिय व्यक्ति से अलगाव या बिछड़ने का दर्द; प्रेम में दूरी का भाव; वियोग।",
  poem: `तुम्हारे विरह में दिन भी रात से लंबे हो गए हैं,\nहर पल बिता है जैसे युग बीत गए हों।\nआकाश भी रोता है मेरे साथ,\nबादलों में छिपे आँसुओं को बरसाता है धरती पर।`,
};

const WordOfTheDay = () => {
  return (
    <section className="bg-pink-50 min-h-screen py-10 px-4 md:px-20">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-rose-600">शब्दाव्य</h1>
        <p className="text-gray-600 italic mt-2">
          हर दिन एक नया शब्द, एक नई कविता, एक नई प्रेरणा
        </p>
      </div>

      <div className="bg-white shadow-lg rounded-xl px-6 py-8 relative max-w-4xl mx-auto">
        <p className="absolute top-4 right-6 text-sm text-gray-500">
          {wordData.date}
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-center text-rose-600 mb-2">
          {wordData.word}
        </h2>

        <hr className="border-dashed border-2 border-pink-100 my-4 w-2/3 mx-auto" />

        <p className="text-center text-gray-600 italic mb-2">
          {wordData.word} ({wordData.pronunciation})
        </p>

        <div className="text-center">
          <span className="bg-rose-500 text-white text-sm px-4 py-1 rounded-full inline-block shadow-md">
            {wordData.type}
          </span>
        </div>

        <p className="text-center text-lg text-gray-700 mt-4">{wordData.meaning}</p>

        <div className="bg-rose-50 text-rose-800 mt-6 rounded-md p-4 border-l-4 border-rose-400 font-medium whitespace-pre-line">
          {wordData.poem}
        </div>
      </div>
    </section>
  );
};

export default WordOfTheDay;
