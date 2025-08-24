import React from "react";

const FeaturedWriter = () => {
  const featuredWriter = {
    name: "महादेवी वर्मा",
    years: "1907–1987",
    image: "https://via.placeholder.com/150", // Replace with actual image
    title: "छायावादी युग की प्रमुख कवयित्री",
    bio: `महादेवी वर्मा हिंदी साहित्य की प्रमुख कवयित्री और लेखिका थीं। वे छायावादी युग की चार प्रमुख स्तंभों में से एक मानी जाती हैं। उनकी रचनाओं में प्रेम, विरह और प्रकृति का सुंदर चित्रण मिलता है। उन्हें 'आधुनिक मीरा' भी कहा जाता है।

उनके प्रमुख काव्य संग्रह ‘नीहार’, ‘रश्मि’, ‘नीरजा’, ‘सांध्यगीत’, ‘दीपशिखा’, ‘यामा’ और ‘प्रथम आयाम’ हैं। उन्हें उनकी कृति ‘यामा’ के लिए ज्ञानपीठ पुरस्कार से सम्मानित किया गया था।`,
    quote:
      "“पीड़ा का विरह-व्यथित रूप ही सौंदर्य है, और वेदना की कविता-मंडित छाया ही प्रेम है।”",
    genres: ["कविता", "निबंध", "रेखाचित्र"],
  };

  const otherWriters = [
    { name: "प्रेमचंद", image: "https://via.placeholder.com/40" },
    { name: "सुमित्रानंदन पंत", image: "https://via.placeholder.com/40" },
    { name: "हरिवंश राय बच्चन", image: "https://via.placeholder.com/40" },
    { name: "मैथिलीशरण गुप्त", image: "https://via.placeholder.com/40" },
    { name: "सूर्यकांत त्रिपाठी निराला", image: "https://via.placeholder.com/40" },
    { name: "जयशंकर प्रसाद", image: "https://via.placeholder.com/40" },
  ];

  return (
    <section className="py-16 px-4 md:px-20 bg-pink-50">
      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-bold text-rose-700 border-l-4 border-rose-400 pl-4 mb-8">
        प्रमुख साहित्यकार
      </h2>

      {/* Main Featured Writer */}
      <div className="bg-white rounded-xl shadow-md p-6 md:p-10 flex flex-col md:flex-row gap-6 mb-12">
        {/* Image */}
        <div className="flex justify-center md:w-1/3">
          <img
            src={featuredWriter.image}
            alt={featuredWriter.name}
            className="rounded-full border-4 border-rose-400 w-40 h-40 object-cover"
          />
        </div>

        {/* Info */}
        <div className="md:w-2/3">
          <h3 className="text-2xl font-bold text-rose-700">{featuredWriter.name}</h3>
          <p className="text-gray-600 mb-2">{featuredWriter.years}</p>
          <p className="italic text-gray-700 mb-4">{featuredWriter.title}</p>

          <div className="text-gray-800 text-sm whitespace-pre-line mb-4">
            {featuredWriter.bio}
          </div>

          <blockquote className="text-rose-600 italic border-l-4 border-rose-300 pl-4 mb-4">
            {featuredWriter.quote}
          </blockquote>

          {/* Genres */}
          <div className="flex gap-4 flex-wrap mt-4">
            {featuredWriter.genres.map((genre, i) => (
              <span
                key={i}
                className="px-4 py-1 rounded-full bg-rose-100 text-rose-700 text-sm font-medium"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Read More */}
          <div className="mt-6">
            <a
              href="#"
              className="text-rose-600 font-semibold hover:underline text-sm"
            >
              और पढ़ें →
            </a>
          </div>
        </div>
      </div>

      {/* Other Writers */}
      <h4 className="text-xl font-semibold text-rose-700 mb-4 text-center">
        अन्य प्रमुख साहित्यकार
      </h4>
      <div className="flex justify-center flex-wrap gap-6">
        {otherWriters.map((writer, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-sm text-gray-700 hover:text-rose-600 cursor-pointer"
          >
            <img
              src={writer.image}
              alt={writer.name}
              className="w-12 h-12 rounded-full border-2 border-rose-300 object-cover mb-1"
            />
            <span>{writer.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWriter;
