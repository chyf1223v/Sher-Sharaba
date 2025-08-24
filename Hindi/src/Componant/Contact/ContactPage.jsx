import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, Send, User, MessageCircle } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    // यहाँ आप बाद में backend connection add करेंगे
    if (formData.name && formData.email && formData.subject && formData.message) {
      console.log('Form submitted:', formData);
      alert('धन्यवाद! आपका संदेश भेज दिया गया है। हम आपको 48 घंटे के भीतर जवाब देंगे।');
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } else {
      alert('कृपया सभी फील्ड भरें।');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      {/* Header */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl font-bold text-rose-600 mb-4">संपर्क करें</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          शब्दों का सम्मान, भावनाओं का सम्मान, साहित्य की सेवा - हमसे जुड़ें और बनें इस अद्भुत यात्रा का हिस्सा
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-rose-600 mb-8 flex items-center gap-3">
              <MessageCircle className="w-8 h-8" />
              संदेश भेजें
            </h2>
            
            <div className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  आपका नाम
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="अपना नाम दर्ज करें"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ईमेल पता
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="अपना ईमेल पता दर्ज करें"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Subject Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  विषय
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="संदेश का विषय"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  संदेश
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="अपना संदेश यहाँ लिखें..."
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-4 rounded-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-5 h-5" />
                संदेश भेजें
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-4 text-center">
              हम आपके संदेश का जवाब 48 घंटे के भीतर देने का प्रयास करेंगे।
            </p>
          </div>

          {/* Contact Information */}
          <div>
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-3xl font-bold text-rose-600 mb-8">संपर्क विवरण</h2>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-rose-100 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">ईमेल</h3>
                    <p className="text-gray-600">sampark@shersharaba.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-rose-100 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">दूरभाष</h3>
                    <p className="text-gray-600">+91 98765 43210</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-rose-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">पता</h3>
                    <p className="text-gray-600">साहित्य भवन, कविता मार्ग, नई दिल्ली - 110001</p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="bg-rose-100 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">कार्यालय समय</h3>
                    <p className="text-gray-600">सोमवार से शुक्रवार: सुबह 10:00 बजे से शाम 6:00 बजे तक</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-rose-600 mb-8 text-center">सामाजिक माध्यम</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Facebook */}
                <div className="text-center">
                  <div className="bg-rose-100 hover:bg-rose-200 p-4 rounded-full mx-auto mb-3 w-16 h-16 flex items-center justify-center transition-all cursor-pointer transform hover:scale-110">
                    <Facebook className="w-8 h-8 text-rose-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">फेसबुक</p>
                </div>

                {/* Twitter */}
                <div className="text-center">
                  <div className="bg-rose-100 hover:bg-rose-200 p-4 rounded-full mx-auto mb-3 w-16 h-16 flex items-center justify-center transition-all cursor-pointer transform hover:scale-110">
                    <Twitter className="w-8 h-8 text-rose-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">ट्विटर</p>
                </div>

                {/* Instagram */}
                <div className="text-center">
                  <div className="bg-rose-100 hover:bg-rose-200 p-4 rounded-full mx-auto mb-3 w-16 h-16 flex items-center justify-center transition-all cursor-pointer transform hover:scale-110">
                    <Instagram className="w-8 h-8 text-rose-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">इंस्टाग्राम</p>
                </div>

                {/* YouTube */}
                <div className="text-center">
                  <div className="bg-rose-100 hover:bg-rose-200 p-4 rounded-full mx-auto mb-3 w-16 h-16 flex items-center justify-center transition-all cursor-pointer transform hover:scale-110">
                    <Youtube className="w-8 h-8 text-rose-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">यूट्यूब</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="bg-rose-600 text-white text-center py-8">
        <p className="text-lg">
          "शब्दों की शक्ति से जुड़ें, साहित्य की सेवा में हमारे साथ चलें"
        </p>
      </div>
    </div>
  );
};

export default ContactPage;