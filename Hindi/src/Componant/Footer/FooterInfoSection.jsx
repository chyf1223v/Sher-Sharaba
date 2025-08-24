import React from "react";

const quickLinks = [
  "मुख्य पृष्ठ",
  "हमारी यात्रा",
  "कविता संग्रह",
  "लेख और विमर्श",
  "साहित्यिक कार्यक्रम",
  "संपर्क करें",
];

const resources = [
  "मासिक पत्रिका",
  "प्रकाशन",
  "कार्यशालाएं",
  "प्रशिक्षण",
  "शब्दकोश",
];

const instagramPosts = [
  { id: 1, img: "https://via.placeholder.com/80", link: "#" },
  { id: 2, img: "https://via.placeholder.com/80", link: "#" },
  { id: 3, img: "https://via.placeholder.com/80", link: "#" },
  { id: 4, img: "https://via.placeholder.com/80", link: "#" },
  { id: 5, img: "https://via.placeholder.com/80", link: "#" },
  { id: 6, img: "https://via.placeholder.com/80", link: "#" },
];

const FooterInfoSection = () => {
  return (
    <div className="bg-pink-50 px-6 lg:px-32 py-10 text-gray-800">
      <h2 className="text-center text-2xl font-bold text-pink-700 mb-2">
        शब्दों के बगीचे में आपका स्वागत है
      </h2>
      <p className="text-center text-gray-600 mb-8">
        कला, साहित्य और संस्कृति के इस संगम में आपके साथ यात्रा करते हुए हमें हर्ष है
      </p>

      <div className="border-t border-pink-300 mb-6 flex justify-center">
        <span className="text-pink-600 font-semibold -mt-3 bg-pink-50 px-4">
          ✽ साहित्य का सफर ✽
        </span>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {/* Left Block */}
        <div>
          <div className="flex items-center gap-2">
            <div className="border-2 border-pink-400 rounded-full p-2 text-xs">
              <div className="text-[10px] leading-tight text-center">
                शेयर<br />शराबा<br />लोगो
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-pink-700">शेर शराबा</h3>
              <p className="italic text-sm text-gray-500">शब्दों की दुनिया का सफर</p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed bg-white p-3 rounded shadow">
            शेर शराबा भारतीय साहित्य और कविता का एक मंच है जो कलाकारों, कवियों और साहित्य प्रेमियों को एक साथ लाता है। हमारा उद्देश्य भारतीय भाषाओं की समृद्ध विरासत को संजोना और नई पीढ़ी तक पहुंचाना है।
          </p>

          <p className="text-pink-600 italic mt-4 border-l-4 border-pink-300 pl-3 text-sm">
            "शब्दों के इस सागर में हर लहर एक कविता है, हर तरंग एक विचार है, और हर बूँद एक अनमोल भावना।"
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-pink-700 font-semibold mb-2">त्वरित लिंक</h4>
          <ul className="space-y-1 text-sm">
            {quickLinks.map((link, i) => (
              <li key={i} className="text-gray-700 hover:text-pink-500 cursor-pointer">✽ {link}</li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-pink-700 font-semibold mb-2">संसाधन</h4>
          <ul className="space-y-1 text-sm">
            {resources.map((item, i) => (
              <li key={i} className="text-gray-700 hover:text-pink-500 cursor-pointer">✽ {item}</li>
            ))}
          </ul>
        </div>

        {/* Instagram Feed */}
        <div>
          <h4 className="text-pink-700 font-semibold mb-2">इंस्टाग्राम फीड</h4>
          <div className="grid grid-cols-3 gap-2">
            {instagramPosts.map((post) => (
              <a
                href={post.link}
                key={post.id}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-1 rounded shadow hover:scale-105 transition"
              >
                <img
                  src={post.img}
                  alt={`Instagram Post ${post.id}`}
                  className="w-full h-16 object-cover rounded"
                />
              </a>
            ))}
          </div>
          <p className="text-sm text-center text-pink-600 mt-2">@shersharaba</p>
        </div>
      </div>
    </div>
  );
};

export default FooterInfoSection;
