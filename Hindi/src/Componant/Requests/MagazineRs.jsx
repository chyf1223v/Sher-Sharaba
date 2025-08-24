import React, { useState } from "react";
import axios from "axios"
import { 
  FaPaperPlane, 
  FaUser, 
  FaEnvelope, 
  FaMobileAlt, 
  FaPenNib, 
  FaBookOpen, 
  FaMapMarkerAlt, 
  FaCalendarAlt, 
  FaLink, 
  FaCreditCard 
} from "react-icons/fa";

const MagazineRs = () => {
  const [submission, setSubmission] = useState({
    name: "",
    email: "",
    mobile: "",
    writeUp: "",
    genre: "",
    theme: "",
    address: "",
    lastPublishDate: "",
    referenceFrom: "",
    payNow: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSubmission((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!submission.name.trim()) newErrors.name = "Please provide your full name";
    if (!submission.email.trim()) newErrors.email = "Please provide a valid email address";
    if (!submission.mobile.trim()) newErrors.mobile = "Please provide a contact number";
    if (!submission.writeUp.trim()) newErrors.writeUp = "Please provide a description of your submission";
    if (!submission.genre.trim()) newErrors.genre = "Please specify the genre";
    if (!submission.theme.trim()) newErrors.theme = "Please specify the theme";
    if (!submission.address.trim()) newErrors.address = "Please provide your address";
    if (!submission.lastPublishDate) newErrors.lastPublishDate = "Please select a date";
    if (!submission.referenceFrom.trim()) newErrors.referenceFrom = "Please provide a reference";
    
    // Email validation
    if (submission.email && !/\S+@\S+\.\S+/.test(submission.email)) {
      newErrors.email = "Please provide a valid email address";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setValidated(true);
      return;
    }
  
    setValidated(true);
    setErrors({});
  
    try {
      const { data } = await axios.post("http://localhost:3000/api/Magazine", submission);
      console.log("Submission Data:", data);
      console.log("Submission Data:", submission);
      setSubmitted(true);
      setValidated(false);
  
      // Reset form fields
      setSubmission({
        name: "",
        email: "",
        mobile: "",
        writeUp: "",
        genre: "",
        theme: "",
        address: "",
        lastPublishDate: "",
        referenceFrom: "",
        payNow: false,
      });
  
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="flex justify-center">
        <div className="w-full max-w-4xl">
          <div className="bg-white shadow-2xl border-0 rounded-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-6">
              <h2 className="text-2xl font-bold mb-0 flex items-center justify-center">
                <FaPaperPlane className="mr-3" />
                Magazine Submission & Article Submission
              </h2>
            </div>
            <div className="p-6">
              {submitted && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6">
                  <span className="block sm:inline">Your submission has been received! We'll review it soon.</span>
                  <button
                    className="absolute top-0 bottom-0 right-0 px-4 py-3"
                    onClick={() => setSubmitted(false)}
                  >
                    <span className="text-2xl">&times;</span>
                  </button>
                </div>
              )}
              
              <div onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaUser className="inline mr-2 text-gray-400" /> Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={submission.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaEnvelope className="inline mr-2 text-gray-400" /> Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={submission.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaMobileAlt className="inline mr-2 text-gray-400" /> Mobile Number
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      value={submission.mobile}
                      onChange={handleChange}
                      placeholder="Enter mobile number"
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.mobile ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-sm text-red-600">{errors.mobile}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaBookOpen className="inline mr-2 text-gray-400" /> Genre
                    </label>
                    <input
                      type="text"
                      name="genre"
                      value={submission.genre}
                      onChange={handleChange}
                      placeholder="Enter genre"
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.genre ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.genre && (
                      <p className="mt-1 text-sm text-red-600">{errors.genre}</p>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaPenNib className="inline mr-2 text-gray-400" /> Write Up
                  </label>
                  <textarea
                    rows={5}
                    name="writeUp"
                    value={submission.writeUp}
                    onChange={handleChange}
                    placeholder="Describe your submission in detail"
                    required
                    className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg resize-none ${
                      errors.writeUp ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.writeUp && (
                    <p className="mt-1 text-sm text-red-600">{errors.writeUp}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaPenNib className="inline mr-2 text-gray-400" /> Theme
                    </label>
                    <input
                      type="text"
                      name="theme"
                      value={submission.theme}
                      onChange={handleChange}
                      placeholder="Enter theme"
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.theme ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.theme && (
                      <p className="mt-1 text-sm text-red-600">{errors.theme}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaMapMarkerAlt className="inline mr-2 text-gray-400" /> Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={submission.address}
                      onChange={handleChange}
                      placeholder="Enter your address"
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.address ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaCalendarAlt className="inline mr-2 text-gray-400" /> Last Publish Date
                    </label>
                    <input
                      type="date"
                      name="lastPublishDate"
                      value={submission.lastPublishDate}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.lastPublishDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.lastPublishDate && (
                      <p className="mt-1 text-sm text-red-600">{errors.lastPublishDate}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaLink className="inline mr-2 text-gray-400" /> Reference From
                    </label>
                    <input
                      type="text"
                      name="referenceFrom"
                      value={submission.referenceFrom}
                      onChange={handleChange}
                      placeholder="How did you hear about us?"
                      required
                      className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                        errors.referenceFrom ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.referenceFrom && (
                      <p className="mt-1 text-sm text-red-600">{errors.referenceFrom}</p>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="payNow"
                      checked={submission.payNow}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                    <span className="ml-2 text-sm font-medium text-gray-700">
                      <FaCreditCard className="inline mr-2 text-gray-400" />
                      Pay Now (Optional)
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-4 rounded-md transition duration-200 flex items-center justify-center text-lg"
                >
                  <FaPaperPlane className="mr-2" /> Submit Your Submission
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MagazineRs;