import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const UpanyasEditForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    authorAge: "",
    authorGender: "male",
    authorLocation: "",
    country: "India",
    description: "",
    type: "उपन्यास",
    language: "hindi",
    script: "devnagri",
    genre: "",
    period: "",
    reference: "",
    status: "published",
    publicationDate: "",
    publisherName: "",
    kal: "",
    kalOther: "",
    vishay: "",
    varg: "",
    categoryType: "",
    category: "",
  });

  const [coverImage, setCoverImage] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/story/${id}`);
        setFormData(res.data);
      } catch (error) {
        Swal.fire("Error", "डेटा प्राप्त करने में समस्या", "error");
      }
    };
    fetchData();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === "coverImage") setCoverImage(files[0]);
    else if (name === "thumbnail") setThumbnail(files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (coverImage) data.append("coverImage", coverImage);
    if (thumbnail) data.append("thumbnail", thumbnail);

    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/story/${id}`, data);
      Swal.fire("Success", "उपन्यास सफलतापूर्वक अपडेट हो गया", "success");
      // navigate("/upanyas-list");
    } catch (err) {
      Swal.fire("Error", "अपडेट करने में त्रुटि", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">उपन्यास अपडेट करें</h1>
              <p className="text-gray-600 mt-1">उपन्यास की जानकारी को संपादित करें</p>
            </div>
            {/* <button
              onClick={() => navigate("/upanyas-list")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors"
            >
              वापस जाएं
            </button> */}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
          {/* Basic Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-blue-500 pl-3">
              मुख्य जानकारी
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  शीर्षक *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="उपन्यास का शीर्षक दर्ज करें"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  प्रकार
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="उपन्यास">उपन्यास</option>
                  <option value="कहानी">कहानी</option>
                  <option value="नाटक">नाटक</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  शैली (Genre) *
                </label>
                <input
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="जैसे: रोमांस, थ्रिलर, ऐतिहासिक"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  भाषा
                </label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="hindi">हिंदी</option>
                  <option value="english">English</option>
                  <option value="urdu">उर्दू</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                विवरण *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="उपन्यास का संक्षिप्त विवरण दें"
              />
            </div>
          </div>

          {/* Author Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-green-500 pl-3">
              लेखक की जानकारी
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  लेखक का नाम *
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="लेखक का पूरा नाम"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  आयु *
                </label>
                <input
                  type="number"
                  name="authorAge"
                  value={formData.authorAge}
                  onChange={handleInputChange}
                  required
                  min="18"
                  max="100"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="लेखक की आयु"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  लिंग
                </label>
                <select
                  name="authorGender"
                  value={formData.authorGender}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="male">पुरुष</option>
                  <option value="female">महिला</option>
                  <option value="other">अन्य</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  स्थान *
                </label>
                <input
                  type="text"
                  name="authorLocation"
                  value={formData.authorLocation}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="शहर, राज्य"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  देश
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="India">भारत</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                  <option value="Canada">Canada</option>
                </select>
              </div>
            </div>
          </div>

          {/* Publication Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-purple-500 pl-3">
              प्रकाशन की जानकारी
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  प्रकाशन दिनांक *
                </label>
                <input
                  type="date"
                  name="publicationDate"
                  value={formData.publicationDate?.split('T')[0]}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  प्रकाशक *
                </label>
                <input
                  type="text"
                  name="publisherName"
                  value={formData.publisherName}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="प्रकाशक का नाम"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  स्थिति
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="published">प्रकाशित</option>
                  <option value="draft">मसौदा</option>
                  <option value="review">समीक्षाधीन</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  काल
                </label>
                <input
                  type="text"
                  name="period"
                  value={formData.period}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="जैसे: आधुनिक काल, मध्यकाल"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  संदर्भ
                </label>
                <input
                  type="text"
                  name="reference"
                  value={formData.reference}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="संदर्भ या स्रोत"
                />
              </div>
            </div>
          </div>

          {/* Category Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-orange-500 pl-3">
              श्रेणी की जानकारी
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  काल श्रेणी
                </label>
                <input
                  type="text"
                  name="kal"
                  value={formData.kal}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="काल श्रेणी"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  अन्य काल
                </label>
                <input
                  type="text"
                  name="kalOther"
                  value={formData.kalOther}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="अन्य काल विवरण"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  विषय
                </label>
                <input
                  type="text"
                  name="vishay"
                  value={formData.vishay}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="मुख्य विषय"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  वर्ग
                </label>
                <input
                  type="text"
                  name="varg"
                  value={formData.varg}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="वर्ग श्रेणी"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  श्रेणी प्रकार
                </label>
                <input
                  type="text"
                  name="categoryType"
                  value={formData.categoryType}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="श्रेणी का प्रकार"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  श्रेणी
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="मुख्य श्रेणी"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-red-500 pl-3">
              चित्र अपलोड करें
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  कवर चित्र
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    name="coverImage"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="coverImage"
                  />
                  <label htmlFor="coverImage" className="cursor-pointer">
                    <div className="text-gray-600">
                      <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className="mt-2 text-sm">कवर चित्र चुनें</p>
                      <p className="text-xs text-gray-500">PNG, JPG तक 10MB</p>
                    </div>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  थंबनेल चित्र
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    name="thumbnail"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="thumbnail"
                  />
                  <label htmlFor="thumbnail" className="cursor-pointer">
                    <div className="text-gray-600">
                      <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className="mt-2 text-sm">थंबनेल चुनें</p>
                      <p className="text-xs text-gray-500">PNG, JPG तक 5MB</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate("/upanyas-list")}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                रद्द करें
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                अपडेट करें
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpanyasEditForm;