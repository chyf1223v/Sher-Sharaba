import React from "react";

const NewsletterSection = () => {
  return (
    <div className="bg-pink-50 py-10 px-4 md:px-16 text-center">
      {/* Quote Section */}
      <div className="bg-pink-100 rounded-xl p-6 md:p-10 max-w-4xl mx-auto mb-10 shadow-md">
        <p className="text-xl md:text-2xl italic text-brown-700 font-medium">
          "शब्द ही वो माध्यम है जिससे हम मनुष्य के ह्रदय से ह्रदय तक पहुँच सकते हैं। कविता और साहित्य के बिना जीवन खाली है, जैसे आकाश बिना तारों के"
        </p>
        <p className="mt-4 font-semibold text-brown-900">- प्रेमचंद जी</p>
      </div>

      {/* Subscription Section */}
      <div className="bg-white rounded-xl shadow-md p-6 md:p-10 max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-pink-700 mb-4">
          हमारी साहित्यिक पत्रिका से जुड़ें
        </h2>
        <p className="text-gray-700 mb-6">
          शेर शराबा के मासिक साहित्यिक समाचार और नवीनतम रचनाओं की जानकारी अपने ईमेल पर प्राप्त करें।
        </p>

        <form className="flex flex-col md:flex-row items-center justify-center gap-4">
          <input
            type="email"
            placeholder="अपना ईमेल पता दर्ज करें"
            className="w-full md:w-2/3 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            type="submit"
            className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-md transition-all duration-300"
          >
            सदस्यता लें
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4 italic">
          हम आपकी जानकारी को सुरक्षित रखते हैं और उसे किसी तीसरे पक्ष के साथ साझा नहीं करते हैं।
        </p>
      </div>
    </div>
  );
};

export default NewsletterSection;
