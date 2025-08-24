import React from 'react';

function AllView() {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center p-4">
      <img
        src="https://cdn-icons-png.flaticon.com/512/564/564619.png"
        alt="Under Construction"
        className="w-24 h-24 mb-4 animate-bounce"
      />
      <h1 className="text-2xl font-bold text-gray-700">पेज पर कार्य चल रहा है</h1>
      <p className="text-gray-500 mt-2">कृपया बाद में पुनः प्रयास करें।</p>
    </div>
  );
}

export default AllView;
