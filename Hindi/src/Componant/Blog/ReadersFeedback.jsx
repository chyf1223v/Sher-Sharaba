// components/ReadersFeedback.jsx
import React, { useState } from "react";

const feedbacks = [
  {
    id: 1,
    name: "अमित शर्मा",
    date: "15 मई, 2025",
    comment:
      "आयुषजी जी की कविता 'अनंत आकाश' वास्तव में अद्भुत है। शब्दों का चयन और भावों की अभिव्यक्ति दिल को छू लेती है। इस तरह की कविताएँ और पढ़ने को मिलें।",
    image: "/images/user1.png",
  },
  {
    id: 2,
    name: "पिया गुप्ता",
    date: "14 मई, 2025",
    comment:
      "हिंदी कविता के विकास पर लिखा गया लेख बहुत ज्ञानवर्धक है। छायावाद से लेकर आधुनिक काल तक की यात्रा का सुंदर विवरण दिया गया है। मैं हिंदी साहित्य की विद्यार्थी हूँ और आपका यह ब्लॉग मेरे लिए बहुत उपयोगी है।",
    image: "/images/user2.png",
  },
  {
    id: 3,
    name: "राहुल त्यागी",
    date: "12 मई, 2025",
    comment:
      "मिर्ज़ा ग़ालिब पर लिखा गया आलेख पढ़कर बहुत अच्छा लगा। उनकी कुछ ग़ज़लों के उदाहरण भी दिए जा सकते थे, जिससे पाठकों को उनकी शायरी का अंदाज़ा मिल सके। फिर भी, संक्षिप्त रूप से लेख अच्छा है।",
    image: "/images/user3.png",
  },
];

const ReadersFeedback = () => {
  const [form, setForm] = useState({ name: "", email: "", comment: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", form);

    // 👉 Add this later for backend API
    // await fetch("/api/feedback", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(form),
    // });

    // Reset form
    setForm({ name: "", email: "", comment: "" });
  };

  return (
    <section className="bg-pink-50 py-12 px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center text-rose-600 mb-10 border-b-2 inline-block border-rose-400 pb-2">
        पाठकों की प्रतिक्रियाएँ
      </h2>

      <div className="space-y-6 mb-12">
        {feedbacks.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-5 flex gap-4 hover:shadow-lg transition-all duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 rounded-full object-cover border border-gray-300"
            />
            <div>
              <div className="flex justify-between items-center flex-wrap">
                <h4 className="font-semibold text-rose-600">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.date}</p>
              </div>
              <p className="text-gray-700 mt-2 text-sm">{item.comment}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Feedback Form */}
      <div className="bg-white shadow-md rounded-xl p-6 max-w-3xl mx-auto">
        <h3 className="text-xl font-semibold text-rose-600 mb-4">
          अपनी प्रतिक्रिया दें
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              नाम
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-rose-300"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ईमेल
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-rose-300"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              प्रतिक्रिया
            </label>
            <textarea
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              rows="4"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-rose-300"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-rose-600 text-white px-6 py-2 rounded-md hover:bg-rose-700 transition"
          >
            सबमिट करें
          </button>
        </form>
      </div>
    </section>
  );
};

export default ReadersFeedback;
