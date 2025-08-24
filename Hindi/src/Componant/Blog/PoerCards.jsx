// File: PoerCards.jsx
import React from 'react';
// import './index.css'; // Tailwind CSS import

const posts = [
  {
    id: 1,
    category: "प्रकृति",
    title: "प्रकृति के रंग: वसंत ऋतु की मनमोहक छटा",
    description:
      "वसंत ऋतु में प्रकृति का नया रूप देखने को मिलता है। पेड़ों पर नई कोपलें निकलती हैं, फूल खिलते हैं और चारों ओर हरियाली फैल जाती है।",
    date: "15 मई, 2025",
    readTime: "7 मिनट पढ़ें",
  },
  {
    id: 2,
    category: "ग़ज़ल",
    title: "ग़ज़ल की दुनिया में मिर्ज़ा ग़ालिब का योगदान",
    description:
      "मिर्ज़ा ग़ालिब उर्दू और फ़ारसी के महान शायर थे। उनकी रचनाओं में गहरे भाव, दर्शन और जीवन के अनुभवों की झलक मिलती है।",
    date: "12 मई, 2025",
    readTime: "10 मिनट पढ़ें",
  },
  {
    id: 3,
    category: "काव्य",
    title: "हिंदी कविता का विकास: छायावाद से अब तक",
    description:
      "हिंदी काव्य में छायावाद एक महत्वपूर्ण काव्य आंदोलन था। इस लेख में छायावाद से आधुनिक काल तक के विकास पर चर्चा की गई है।",
    date: "8 मई, 2025",
    readTime: "15 मिनट पढ़ें",
  },
];

const PoerCards = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-12 bg-pink-50 min-h-screen">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-rose-700 mb-8">
        नवीनतम रचनाएँ
      </h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white shadow-md rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
          >
            <div>
              <span className="inline-block px-4 py-1 mb-4 text-white text-sm rounded-full bg-rose-500">
                {post.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-rose-700 mb-3">
                {post.title}
              </h3>
              <p className="text-gray-700 text-base leading-relaxed">
                {post.description}
              </p>
            </div>
            <div className="mt-6 text-sm text-gray-600 flex items-center justify-between">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                {post.date}
              </span>
              <span>{post.readTime}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PoerCards;
