import React from "react";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaTelegram,
  FaYoutube,
  FaEnvelope,
} from "react-icons/fa";

const socialLinks = [
  {
    id: 1,
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    desc: "समूह में जुड़ें",
    color: "border-green-400 text-green-600",
  },
  {
    id: 2,
    icon: <FaFacebookF />,
    label: "Facebook",
    desc: "पेज लाइक करें",
    color: "border-blue-400 text-blue-600",
  },
  {
    id: 3,
    icon: <FaInstagram />,
    label: "Instagram",
    desc: "फॉलो करें",
    color: "border-pink-400 text-pink-600",
  },
  {
    id: 4,
    icon: <FaTelegram />,
    label: "Telegram",
    desc: "चैनल जॉइन करें",
    color: "border-sky-400 text-sky-600",
  },
  {
    id: 5,
    icon: <FaYoutube />,
    label: "YouTube",
    desc: "सब्सक्राइब करें",
    color: "border-red-400 text-red-600",
  },
  {
    id: 6,
    icon: <FaEnvelope />,
    label: "संपर्क",
    desc: "मेल करें",
    color: "border-gray-400 text-gray-700",
  },
];

const FooterSection = () => {
  return (
    <footer className="bg-pink-50 py-10 text-center text-gray-800 px-4">
      <h2 className="text-2xl font-semibold text-pink-700 mb-2">
        हमारे साथ जुड़ें
      </h2>
      <p className="mb-8 text-gray-600">
        साहित्य और कला के इस सफर में हमारे साथ जुड़ें और अपनी प्रतिभा को नए
        आयाम दें
      </p>

      {/* Social icons */}
      <div className="flex flex-wrap justify-center gap-6 mb-10">
        {socialLinks.map((link) => (
          <div
            key={link.id}
            className="flex flex-col items-center w-28 hover:scale-105 transition"
          >
            <div
              className={`text-2xl p-3 rounded-full border-2 ${link.color} bg-white shadow`}
            >
              {link.icon}
            </div>
            <h3 className={`mt-2 font-bold ${link.color.split(" ")[1]}`}>
              {link.label}
            </h3>
            <p className="text-sm text-gray-600">{link.desc}</p>
          </div>
        ))}
      </div>

      {/* Divider Icons */}
      <div className="flex justify-center gap-2 text-pink-400 text-lg mb-4">
        <span>✽</span>
        <span>✽</span>
        <span>✽</span>
      </div>

      <div className="border-t border-pink-100 pt-4 text-sm text-gray-600 flex flex-col gap-1 items-center">
        <p>© 2025 शेयर शराबा - सभी अधिकार सुरक्षित</p>
        <div className="flex flex-wrap justify-center gap-4 mt-2 text-sm">
          <a href="#" className="hover:text-pink-500">
            गोपनीयता नीति
          </a>
          <a href="#" className="hover:text-pink-500">
            उपयोग की शर्तें
          </a>
          <a href="#" className="hover:text-pink-500">
            कुकीज़ नीति
          </a>
          <a href="#" className="hover:text-pink-500">
            हमारे बारे में
          </a>
          <a href="#" className="hover:text-pink-500">
            संपर्क करें
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
