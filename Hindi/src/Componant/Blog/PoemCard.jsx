// PoemCard.jsx (Single component with demo)
import React from "react";

const PoemCard = () => {
  const poemData = {
    title: "अनंत आकाश",
    lines: [
      "तारों भरा आकाश देखो, चाँद की चांदनी में नहाया",
      "मन मेरा इस शांत रात में, कितने सपने सजाया",
      "शब्दों का सागर लहराया, भावों की नदियां बहती",
      "आओ मिलकर इस अनंत में, कविता की नौका खेते",
      "",
      "सूरज की पहली किरणों में, नया सवेरा जागा",
      "हर पल, हर क्षण, हर लम्हा, जीवन का संगीत बागा",
      "प्रकृति की गोद में बैठकर, काव्य के मोती चुनते",
      "शब्द हमारे साथी बनकर, अनकही कहानी सुनते"
    ],
    poet: {
      name: "आयुषोत्तम शर्मा",
      description: "आधुनिक कवि",
      image: "https://via.placeholder.com/80x80?text=कवि"
    }
  };

  return (
    <div className="bg-[#fff6f1] p-6 rounded-3xl shadow-xl w-full flex flex-col items-center">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-[#cc3366] mb-6 text-center">
        {poemData.title}
      </h2>

      {/* Poem Lines */}
      <div className="bg-white px-6 py-8 rounded-xl shadow-md w-full max-w-3xl text-center space-y-3">
        {poemData.lines.map((line, idx) => (
          <p
            key={idx}
            className={`text-lg md:text-xl text-[#333] leading-relaxed ${
              line.trim() === "" ? "mt-4" : ""
            }`}
          >
            {line}
          </p>
        ))}
      </div>

      {/* Poet Info */}
      {poemData.poet && (
        <div className="mt-8 flex items-center space-x-4 bg-[#fff0f5] px-5 py-4 rounded-full shadow border border-pink-200">
          <img
            src={poemData.poet.image}
            alt="कवि"
            className="w-14 h-14 rounded-full border-2 border-[#cc3366] object-cover"
          />
          <div className="text-left">
            <h4 className="text-lg font-bold text-[#cc3366]">{poemData.poet.name}</h4>
            <p className="text-gray-600 text-sm">{poemData.poet.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PoemCard;
