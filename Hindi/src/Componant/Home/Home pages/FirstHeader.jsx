import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FirstHeader = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Replace this with your actual API endpoint
    axios.get(`${import.meta.env.VITE_API_URL}/api/first-header`)
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-[#fdf4ee] text-center py-10 px-4">
      <h1 className="text-4xl font-bold text-pink-700 mb-2">काव्यात्मक लोक</h1>
      <div className="w-32 h-[1px] bg-pink-500 mx-auto mb-4"></div>
      <p className="text-lg text-gray-700 mb-10">
        {data?.subheading || 'उस नाज़ुक सीमा पर चलें...'}
      </p>

      <div className="max-w-4xl mx-auto relative group transition-all duration-300">
        <img
      //     src={data?.imageUrl}
      src='sher.jpg'
          alt="Header"
          className="rounded-lg w-full shadow-lg object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center text-white transition-opacity duration-500 rounded-lg">
          <h3 className="text-2xl font-bold">{data?.writerName} Chetan</h3>
          <p className="mt-2 max-w-md text-sm text-gray-200">{data?.writerDescription}</p>
        </div>
      </div>

      <p className="mt-8 italic text-gray-600">
        {data?.footerText || 'जहां वन की फुसफुसाहट...'}
      </p>
    </div>
  );
};

export default FirstHeader;
