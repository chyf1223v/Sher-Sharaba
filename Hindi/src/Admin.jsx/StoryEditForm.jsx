import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const StoryEditForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    language: "hindi",
    type: "कहानी",
    authorAge: "",
    authorGender: "",
    authorLocation: "",
    country: "India",
    script: "devnagri",
    genre: "",
    period: "",
    status: "",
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
  const [existingImages, setExistingImages] = useState({
    coverImage: "",
    thumbnail: "",
  });

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/story/${id}`)
      .then((res) => {
        const story = res.data;
        setFormData({
          ...story,
          publicationDate: story.publicationDate?.slice(0, 10),
        });
        setExistingImages({
          coverImage: story.coverImage,
          thumbnail: story.thumbnail,
        });
      })
      .catch((error) => {
        Swal.fire("त्रुटि", "कहानी लोड नहीं हो पाई", "error");
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      if (name === "coverImage") setCoverImage(files[0]);
      if (name === "thumbnail") setThumbnail(files[0]);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedData = new FormData();
    for (let key in formData) {
      updatedData.append(key, formData[key]);
    }

    updatedData.append("folder", "kahani");
    if (coverImage) updatedData.append("coverImage", coverImage);
    if (thumbnail) updatedData.append("thumbnail", thumbnail);

    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/story/${id}`, updatedData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      Swal.fire("सफल", "कहानी सफलतापूर्वक अपडेट हो गई!", "success");
      // navigate("/admin/kahani");
    } catch (error) {
      Swal.fire("त्रुटि", "कहानी अपडेट नहीं हो पाई", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                📖 कहानी अपडेट करें
              </h1>
              <p className="text-gray-600 mt-1">कहानी की जानकारी को संपादित करें</p>
            </div>
            {/* <button
              onClick={() => navigate("/")}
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
              📚 मुख्य जानकारी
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
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="कहानी का शीर्षक दर्ज करें"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  प्रकार
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="कहानी">कहानी</option>
                  <option value="लघु कहानी">लघु कहानी</option>
                  <option value="नाटक">नाटक</option>
                  <option value="उपन्यास">उपन्यास</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  शैली (Genre)
                </label>
                <input
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="जैसे: रोमांस, थ्रिलर, सामाजिक"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  भाषा
                </label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="hindi">हिंदी</option>
                  <option value="english">English</option>
                  <option value="urdu">उर्दू</option>
                  <option value="punjabi">पंजाबी</option>
                  <option value="bengali">बंगाली</option>
                </select>
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                विवरण
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="कहानी का संक्षिप्त विवरण दें"
              />
            </div>
          </div>

          {/* Author Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-green-500 pl-3">
              ✍️ रचनाकार की जानकारी
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  रचनाकार का नाम
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="रचनाकार का पूरा नाम"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  लेखक की उम्र
                </label>
                <input
                  type="text"
                  name="authorAge"
                  value={formData.authorAge}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="रचनाकार की आयु"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  लिंग
                </label>
                <select
                  name="authorGender"
                  value={formData.authorGender}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">चुनें</option>
                  <option value="male">पुरुष</option>
                  <option value="female">महिला</option>
                  <option value="other">अन्य</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  स्थान
                </label>
                <input
                  type="text"
                  name="authorLocation"
                  value={formData.authorLocation}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
              📖 प्रकाशन की जानकारी
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  प्रकाशन तिथि
                </label>
                <input
                  type="date"
                  name="publicationDate"
                  value={formData.publicationDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  प्रकाशक का नाम
                </label>
                <input
                  type="text"
                  name="publisherName"
                  value={formData.publisherName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">चुनें</option>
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
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="जैसे: आधुनिक काल, मध्यकाल"
                />
              </div>
            </div>
          </div>

          {/* Category Information */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-orange-500 pl-3">
              🏷️ श्रेणी की जानकारी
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
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="मुख्य विषय"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  वर्ग
                </label>
                <select
                  name="varg"
                  value={formData.varg}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">चुनें</option>
                  <option value="naye">नए</option>
                  <option value="prashiddh">प्रसिद्ध</option>
                  <option value="suprashiddh">सुप्रसिद्ध</option>
                  <option value="legendary">लीजेंडरी</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  श्रेणी प्रकार
                </label>
                <input
                  type="text"
                  name="categoryType"
                  value={formData.categoryType}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="मुख्य श्रेणी"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 border-l-4 border-red-500 pl-3">
              🖼️ चित्र अपलोड करें
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  कवर चित्र
                </label>
                {existingImages.coverImage && (
                  <div className="mb-3">
                    <img
                      src={`${import.meta.env.VITE_API_URL}/uploads/media/${existingImages.coverImage}`}
                      alt="Cover Preview"
                      className="h-32 w-32 object-cover rounded-lg border border-gray-200"
                    />
                    <p className="text-xs text-gray-500 mt-1">मौजूदा कवर चित्र</p>
                  </div>
                )}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    name="coverImage"
                    onChange={handleChange}
                    className="hidden"
                    id="coverImage"
                    accept="image/*"
                  />
                  <label htmlFor="coverImage" className="cursor-pointer">
                    <div className="text-gray-600">
                      <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className="mt-2 text-sm">नया कवर चित्र चुनें</p>
                      <p className="text-xs text-gray-500">PNG, JPG तक 10MB</p>
                    </div>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  थंबनेल चित्र
                </label>
                {existingImages.thumbnail && (
                  <div className="mb-3">
                    <img
                      src={`${import.meta.env.VITE_API_URL}/uploads/media/${existingImages.thumbnail}`}
                      alt="Thumbnail Preview"
                      className="h-32 w-32 object-cover rounded-lg border border-gray-200"
                    />
                    <p className="text-xs text-gray-500 mt-1">मौजूदा थंबनेल चित्र</p>
                  </div>
                )}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    name="thumbnail"
                    onChange={handleChange}
                    className="hidden"
                    id="thumbnail"
                    accept="image/*"
                  />
                  <label htmlFor="thumbnail" className="cursor-pointer">
                    <div className="text-gray-600">
                      <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className="mt-2 text-sm">नया थंबनेल चुनें</p>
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
                onClick={() => navigate("/admin/kahani")}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                रद्द करें
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
              >
                ✅ अपडेट करें
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StoryEditForm;