import React, { useState } from "react";

const SubmitPoemForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    title: "",
    content: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // TODO: Send to backend using axios.post()
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-8 md:p-12 max-w-5xl mx-auto my-16">
      <h2 className="text-center text-2xl md:text-3xl font-bold text-rose-700 mb-2">
        अपनी रचना भेजें
      </h2>
      <p className="text-center text-gray-600 mb-8">
        आज के शब्द 'विरह' पर आधारित अपनी कविता या लघु कथा हमें भेजें
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium text-gray-700">नाम</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">ईमेल</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
              required
            />
          </div>
        </div>

        {/* City & Title */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium text-gray-700">शहर</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">शीर्षक</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border border-orange-200 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>
        </div>

        {/* Poem/Content */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">रचना</label>
          <textarea
            name="content"
            rows="6"
            value={formData.content}
            onChange={handleChange}
            className="w-full border border-orange-200 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
            required
          />
        </div>

        {/* Submit */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-amber-800 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-amber-900 transition"
          >
            प्रस्तुत करें
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitPoemForm;
