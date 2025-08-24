import React from "react";

const SherSharabaTeam = () => {
  const teamMembers = [
    {
      name: "आन्या शर्मा",
      role: "संस्थापक और संरक्षक",
      image: "/images/team/aanya.jpg",
      description:
        "शब्दों की आजीवन भक्त, जिन्हें ग़ज़लों और प्रकृति कविता के प्रति विशेष लगाव है।",
    },
    {
      name: "राहुल मेहता",
      role: "साहित्यिक इतिहासकार",
      image: "/images/team/rahul.jpg",
      description:
        "शास्त्रों और महाकाव्य में काव्य रूपों के विकास का पता लगाने में विशेषज्ञ।",
    },
    {
      name: "ज़ारा खान",
      role: "समकालीन कविता संपादक",
      image: "/images/team/zara.jpg",
      description:
        "उभरती आवाज़ों के प्रति कान रखने वाली, जो काव्य सीमाओं को चुनौती देती हैं और विस्तार करती हैं।",
    },
    {
      name: "विक्रम पटेल",
      role: "कार्यशाला संचालक",
      image: "/images/team/vikram.jpg",
      description:
        "नवोदित कवियों को उनकी प्रामाणिक आवाज़ खोजने की प्रक्रिया में मार्गदर्शन करते हैं।",
    },
  ];

  return (
    <div className="bg-pink-50 py-16 px-4 md:px-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-700 mb-2">
          शेर शराबा के पीछे के दिमाग
        </h2>
        <p className="text-gray-700 text-lg">
          उन जुनूनी व्यक्तियों से मिलें जो हमारे साहित्यिक आश्रय में जान फूंकते हैं
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden text-center hover:shadow-lg transition duration-300"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-72 object-cover object-top"
            />
            <div className="p-4">
              <h3 className="text-orange-700 font-semibold text-lg">
                {member.name}
              </h3>
              <p className="text-pink-600 text-sm mb-2">{member.role}</p>
              <p className="text-gray-700 text-sm leading-relaxed">
                {member.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SherSharabaTeam;