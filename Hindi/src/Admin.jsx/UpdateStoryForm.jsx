import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateStoryForm = () => {
  const { id } = useParams(); // story id from URL
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    authorAge: '',
    authorGender: '',
    authorLocation: '',
    country: 'India',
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

  const [coverImage, setCoverImage] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);

  // 👉 Load existing story
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/story/${id}`)
      .then((res) => {
        const data = res.data;
        setFormData({
          ...data,
          publicationDate: data.publicationDate?.split('T')[0] || '', // format yyyy-mm-dd
        });
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'coverImage') setCoverImage(files[0]);
    else if (name === 'thumbnail') setThumbnail(files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    // Append fields
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (coverImage) data.append('coverImage', coverImage);
    if (thumbnail) data.append('thumbnail', thumbnail);

    try {
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/story/${id}`,
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      alert('Story Updated Successfully!');
      navigate('/admin/stories'); // redirect after update
    } catch (error) {
      console.error(error);
      alert('Update failed!');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-3xl mx-auto space-y-4 bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-bold mb-4">Update Story</h2>

      <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="input" required />
      <input type="text" name="author" value={formData.author} onChange={handleChange} placeholder="Author" className="input" required />
      <input type="number" name="authorAge" value={formData.authorAge} onChange={handleChange} placeholder="Author Age" className="input" required />

      <select name="authorGender" value={formData.authorGender} onChange={handleChange} className="input" required>
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>

      <input type="text" name="authorLocation" value={formData.authorLocation} onChange={handleChange} placeholder="Location" className="input" required />
      <select name="country" value={formData.country} onChange={handleChange} className="input" required>
        <option value="India">India</option>
        <option value="Other">Other</option>
      </select>

      <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="input" required />

      <input type="date" name="publicationDate" value={formData.publicationDate} onChange={handleChange} className="input" required />

      <input type="text" name="publisherName" value={formData.publisherName} onChange={handleChange} placeholder="Publisher Name" className="input" required />

      <select name="type" value={formData.type} onChange={handleChange} className="input" required>
        <option value="">Select Type</option>
        <option value="कवि">कवि</option>
        <option value="गीत">गीत</option>
        <option value="उपन्यास">उपन्यास</option>
        {/* Add more as needed */}
      </select>

      <select name="language" value={formData.language} onChange={handleChange} className="input" required>
        <option value="hindi">Hindi</option>
        <option value="english">English</option>
        <option value="urdu">Urdu</option>
      </select>

      <input type="text" name="script" value={formData.script} onChange={handleChange} placeholder="Script" className="input" required />
      <input type="text" name="genre" value={formData.genre} onChange={handleChange} placeholder="Genre" className="input" required />
      <input type="text" name="period" value={formData.period} onChange={handleChange} placeholder="Period" className="input" required />

      <input type="text" name="reference" value={formData.reference} onChange={handleChange} placeholder="Reference" className="input" />
      <select name="status" value={formData.status} onChange={handleChange} className="input" required>
        <option value="published">Published</option>
        <option value="not_published">Not Published</option>
      </select>

      {/* Optional fields */}
      <input type="text" name="kal" value={formData.kal} onChange={handleChange} placeholder="Kal" className="input" />
      <input type="text" name="kalOther" value={formData.kalOther} onChange={handleChange} placeholder="Kal Other" className="input" />
      <input type="text" name="vishay" value={formData.vishay} onChange={handleChange} placeholder="Vishay" className="input" />
      <select name="varg" value={formData.varg} onChange={handleChange} className="input">
        <option value="">Select Varg</option>
        <option value="naye">नये</option>
        <option value="prashiddh">प्रसिद्ध</option>
        <option value="suprashiddh">सुप्रसिद्ध</option>
        <option value="legendary">लीजेंडरी</option>
      </select>

      <select name="categoryType" value={formData.categoryType} onChange={handleChange} className="input">
        <option value="">Select Category Type</option>
        <option value="rachna">रचना</option>
        <option value="rachnakar">रचनाकार</option>
        <option value="kaal">काल</option>
        <option value="vishay">विषय</option>
        <option value="ling">लिंग</option>
        <option value="vichar">विचार</option>
        <option value="sthiti">स्थिति</option>
      </select>

      <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="Category" className="input" />

      {/* File Inputs */}
      <label>Cover Image:</label>
      <input type="file" name="coverImage" accept="image/*" onChange={handleFileChange} />

      <label>Thumbnail:</label>
      <input type="file" name="thumbnail" accept="image/*" onChange={handleFileChange} />

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Update</button>
    </form>
  );
};

export default UpdateStoryForm;
