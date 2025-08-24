// components/UpcomingEvents.jsx
import React from "react";

const eventData = [
  {
    id: 1,
    tag: "कार्यक्रम",
    title: "काव्य संध्या: प्रकृति के रंग",
    description:
      "प्रकृति पर आधारित कविताओं का पाठ और चर्चा। प्रसिद्ध कवि विनोद कुमार शुक्ला के विशेष सानिध्य में।",
    date: "30 मई, 2025",
    location: "दिल्ली",
    image: "/images/kavya.jpg", // demo image path
  },
  {
    id: 2,
    tag: "कार्यक्रम",
    title: "ग़ज़ल समारोह: शाम-ए-ग़ज़ल",
    description:
      "प्रसिद्ध शायरों द्वारा ग़ज़लों का पाठ और संगीतमय प्रस्तुति। साथ ही नए शायरों के लिए मंच का अवसर।",
    date: "10 जून, 2025",
    location: "मुंबई",
    image: "/images/ghazal.jpg",
  },
  {
    id: 3,
    tag: "सम्मेलन",
    title: "अखिल भारतीय हिंदी साहित्य सम्मेलन",
    description:
      "हिंदी साहित्य के विकास और भविष्य पर चर्चा। प्रसिद्ध साहित्यकारों के व्याख्यान और पैनल डिस्कशन।",
    date: "15-17 जुलाई, 2025",
    location: "जयपुर",
    image: "/images/sammelan.jpg",
  },
];

const UpcomingEvents = () => {
  return (
    <section className="bg-pink-50 py-12 px-6 md:px-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-rose-600 mb-8">
        आगामी साहित्यिक कार्यक्रम
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {eventData.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-xl shadow-lg p-4 relative hover:scale-[1.02] transition-all duration-300"
          >
            <div className="relative h-48 rounded-md overflow-hidden mb-4">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 right-2 bg-rose-500 text-white text-sm px-3 py-1 rounded-full shadow-md">
                {event.tag}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-rose-600 mb-2">
              {event.title}
            </h3>
            <p className="text-gray-700 text-sm mb-4">{event.description}</p>
            <div className="flex justify-between items-center text-sm text-gray-600 border-t pt-3">
              <div className="flex items-center gap-1">
                <span className="text-lg">📅</span>
                {event.date}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-lg">📍</span>
                {event.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingEvents;
