import React, { useEffect, useState } from "react";
import axios from "axios";
import { 
  FaUser, 
  FaEnvelope, 
  FaMobileAlt, 
  FaBook, 
  FaPaperPlane 
} from "react-icons/fa";


const ReaderRe = () => {
const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    interestedIn: "POETRY",
  });

  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/api/GetReader");
        setSubmissions(data.data);
        setSubmissions([]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");
    
    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Please provide your full name";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Please provide a valid email address";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please provide a valid email address";
    }
    
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Please provide a valid mobile number";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setValidated(true);
      return;
    }

    // Additional custom validations
    const emailExists = submissions.some((submission) => submission.email === formData.email);
    if (emailExists) {
      setError("This email has already submitted a request.");
      return;
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(formData.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      const { data } = await axios.post("http://localhost:3000/api/Reader-Data", formData);
      setSubmissions((prev) => [...prev, { ...data.data, id: Date.now() }]);
      console.log("Form submitted:", formData);
      setSubmissions((prev) => [...prev, { ...formData, id: Date.now() }]);
      setIsSubmitted(true);
      setValidated(false);
      setErrors({});

      setTimeout(() => {
        setFormData({ name: "", email: "", mobile: "", interestedIn: "POETRY" });
        setIsSubmitted(false);
      }, 2000);
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Failed to submit request. Please try again.");
    }
  };

  return (
    <>
      <div className="container mx-auto py-12 px-4">
        <div className="flex justify-center">
          <div className="w-full max-w-4xl">
            <div className="bg-white shadow-2xl border-0 rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-6">
                <h2 className="text-2xl font-bold mb-0 flex items-center justify-center">
                  <FaBook className="mr-3" />
                  Reader Request Form
                </h2>
              </div>
              
              <div className="p-6">
                <div onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaUser className="inline mr-2 text-gray-400" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                          errors.name ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter your full name"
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
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter your email"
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
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg ${
                          errors.mobile ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter 10-digit mobile number"
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-sm text-red-600">{errors.mobile}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FaBook className="inline mr-2 text-gray-400" /> Interested In
                      </label>
                      <select
                        name="interestedIn"
                        value={formData.interestedIn}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                      >
                        <option value="POETRY">Poetry</option>
                        <option value="STORY">Story</option>
                        <option value="NOVEL">Novel</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center mb-6">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    onClick={handleSubmit}
                    disabled={isSubmitted}
                    className={`w-full py-4 px-4 rounded-md transition duration-200 flex items-center justify-center text-lg font-medium ${
                      isSubmitted 
                        ? 'bg-green-600 text-white cursor-not-allowed' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <FaPaperPlane className="mr-2" />
                    {isSubmitted ? "Submitted" : "Submit Request"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     
    </>
  );
}

export default ReaderRe;