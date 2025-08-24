import React from "react";

const AboutSherSharaba = () => {
  return (
    <div className="bg-pink-50 py-10 px-4 md:px-16">
      <div className="relative rounded-xl overflow-hidden max-w-6xl mx-auto shadow-md">
        <img
          src="/path-to-your-background-image.jpg"
          alt="Background"
          className="w-full h-[400px] object-cover md:object-center"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            शेर शराबा के बारे में
          </h1>
          <p className="text-lg md:text-xl italic">
            शब्दों का वह आश्रय जहाँ वे आत्मा के साथ नृत्य करते हैं
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutSherSharaba;
