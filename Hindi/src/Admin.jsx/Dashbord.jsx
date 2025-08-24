import React, { useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [formData, setFormData] = useState({
    coverImage: "",
    thumbnail: "",
    banner: "",
    title: '',
    author: '',
    authorAge: '',
    authorGender: '',
    authorLocation: '',
    country: '',
    description: '',
    type: '',
    language: '',
    script: '',
    genre: '',
    period: '',
    reference: '',
    status: '',
    publicationDate: '',
    publisherName: '',
    kal: '',
    kalOther: '',
    vishay: '',
    varg: '',
    categoryType: '',
    category: '',
  });
     
  const categoryOptions = {
    rachna: ['सभी', 'कविता', 'कहानी', 'उपन्यास', 'गीत'],
    rachnakar: ['सभी', 'कवि', 'कहानीकार', 'उपन्यासकार', 'गीतकार'],
    kaal: ['सभी', 'अधिकाल', 'भक्तिकाल', 'रीतिकाल', 'आधुनिक काल', 'समकालीन'],
    vishay: ['सभी', 'प्रकृति', 'प्रेम', 'जीवन', 'समाज', 'देशभक्ति'],
    ling: ['पुरुष', 'स्त्री', 'ट्रांसजेंडर'],
    vichar: ['सभी', 'साहित्यिक', 'राजनीतिक', 'दार्शनिक', 'आधुनिक', 'अर्थशास्त्रीय'],
    sthiti: ['सभी', 'पुलवामा', 'अकाल', 'अन्य'],
  };
  
  const handleChange = (e) => {
    const { name, type, files, value, multiple } = e.target;
  
    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0], // single file
      }));
    } else if (name === "categoryType") {
      // Reset category on categoryType change
      setFormData((prev) => ({
        ...prev,
        categoryType: value,
        category: "", // reset selected category
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: multiple
          ? Array.from(e.target.selectedOptions, (opt) => opt.value)
          : value,
      }));
    }
  };
  
  // Hindi or Urdu selected?
  const isHindiOrUrdu = formData.language === 'hindi' || formData.language === 'urdu';

  // Kal options
  const kalOptions = ['प्राचीन', 'मध्यकालीन', 'आधुनिक', 'Other'];

  // Type options based on language
  const getTypeOptions = () => {
    if (formData.language === 'hindi') {
      return ['कवि', 'कविता', 'कहानिकार', 'कहानी', 'उपन्यास', 'उपन्यासकार', 'गीतकार', 'गीत'];
    } else if (formData.language === 'urdu') {
      return ['شاعر', 'نظم', 'کہانی نویس', 'کہانی', 'ناول', 'ناول نگار', 'گیت کار', 'گیت'];
    } else {
      return ['poetry', 'novel', 'story'];
    }
  };

  const handleSubmit = async () => {
    try {
      const data = new FormData();
  
      // append files
      data.append("coverImage", formData.coverImage);
      data.append("thumbnail", formData.thumbnail);
      if (formData.banner) {
        data.append("banner", formData.banner);
      }
  
      // append all other fields
      Object.keys(formData).forEach((key) => {
        if (
          key !== "coverImage" &&
          key !== "thumbnail" &&
          key !== "banner" &&
          formData[key]
        ) {
          data.append(key, formData[key]);
        }
      });
  
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/submit`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
  
      console.log("Response:", res.data);
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h2 className="text-2xl font-bold text-center mb-8">Add New Story</h2>
      <form className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Banner</label>
            <input 
              type="file" 
              name="coverImage" 
              onChange={handleChange}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail</label>
            <input 
              type="file" 
              name="thumbnail" 
              onChange={handleChange}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100"
            />
          </div>
        </div>

        {/* Language before Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
            <select 
              name="language" 
              value={formData.language} 
              onChange={handleChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">Select Language</option>
              <option value="hindi">हिन्दी</option>
              <option value="english">English</option>
              <option value="urdu">اردو</option>
            </select>
          </div>
               
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isHindiOrUrdu ? "प्रकार (Type)" : "Type"}
            </label>
            <select 
              name="type" 
              value={formData.type} 
              onChange={handleChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">Select</option>
              {getTypeOptions().map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>       

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category Type</label>
            <select
              name="categoryType"
              value={formData.categoryType}
              onChange={handleChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">चुनें</option>
              {Object.keys(categoryOptions).map((key) => (
                <option key={key} value={key}>{key}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              disabled={!formData.categoryType}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md disabled:bg-gray-100 disabled:text-gray-500"
            >
              <option value="">चुनें</option>
              {formData.categoryType &&
                categoryOptions[formData.categoryType].map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {isHindiOrUrdu && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">काल (Kal)</label>
              <select 
                name="kal" 
                value={formData.kal} 
                onChange={handleChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="">चुनें</option>
                {kalOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              {formData.kal === 'Other' && (
                <input
                  className="mt-2 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
                  type="text"
                  name="kalOther"
                  placeholder="अपना काल दर्ज करें"
                  value={formData.kalOther}
                  onChange={handleChange}
                />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">विषय (Vishay)</label>
              <input
                type="text"
                name="vishay"
                placeholder="उदाहरण: प्रेम, देशभक्ति"
                value={formData.vishay}
                onChange={handleChange}
                className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">वर्ग (Varg)</label>
              <select 
                name="varg" 
                value={formData.varg} 
                onChange={handleChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="">वर्ग चुनें</option>
                <option value="naye">नये</option>
                <option value="prashiddh">प्रसिद्ध</option>
                <option value="suprashiddh">सुप्रसिद्ध</option>
                <option value="legendary">लैजेंडरी</option>
              </select>
            </div>
          </div>
        )}
             
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input 
            type="text" 
            name="title" 
            placeholder="Enter title" 
            value={formData.title} 
            onChange={handleChange}
            className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author Name</label>
          <input 
            type="text" 
            name="author" 
            placeholder="Enter author's name" 
            value={formData.author} 
            onChange={handleChange}
            className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author Age</label>
            <input 
              type="number" 
              name="authorAge" 
              placeholder="Enter age" 
              value={formData.authorAge} 
              onChange={handleChange}
              className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author Gender</label>
            <select 
              name="authorGender" 
              value={formData.authorGender} 
              onChange={handleChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Author Location</label>
            <input 
              type="text" 
              name="authorLocation" 
              placeholder="Enter location" 
              value={formData.authorLocation} 
              onChange={handleChange}
              className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <select 
              name="country" 
              value={formData.country} 
              onChange={handleChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">Select Country</option>
              <option value="India">India</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea 
            rows={3} 
            name="description" 
            placeholder="Enter description" 
            value={formData.description} 
            onChange={handleChange}
            className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Script</label>
            <select 
              name="script" 
              value={formData.script} 
              onChange={handleChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">Select Script</option>
              <option value="devnagri">Devnagri</option>
              <option value="roman">Roman</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
            <input 
              type="text" 
              name="genre" 
              value={formData.genre} 
              onChange={handleChange}
              className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
            <input 
              type="text" 
              name="period" 
              value={formData.period} 
              onChange={handleChange}
              className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reference</label>
            <input 
              type="text" 
              name="reference" 
              value={formData.reference} 
              onChange={handleChange}
              className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select 
              name="status" 
              value={formData.status} 
              onChange={handleChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">Select Status</option>
              <option value="published">Published</option>
              <option value="not_published">Not Published</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Publication Date</label>
            <input 
              type="date" 
              name="publicationDate" 
              value={formData.publicationDate} 
              onChange={handleChange}
              className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Publisher Name</label>
            <input 
              type="text" 
              name="publisherName" 
              value={formData.publisherName} 
              onChange={handleChange}
              className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md p-2 border"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Dashboard;