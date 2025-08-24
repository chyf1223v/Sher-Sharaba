import React, { useState } from "react";
import MagazineRs from "../Requests/MagazineRs";
import MemberRs from "../Requests/MemberRs";
import ReaderRe from "../Requests/ReaderRe";

const Donate = () => {
  const [selected, setSelected] = useState(null);

  const buttons = [
    { id: "magazine", label: "मैं एक पत्रिका प्रतिनिधि हूँ" },
    { id: "member", label: "मैं एक संस्था / सदस्य हूँ" },
    { id: "reader", label: "मैं एक पाठक हूँ" },
  ];

  const renderComponent = () => {
    switch (selected) {
      case "magazine":
        return <MagazineRs />;
      case "member":
        return <MemberRs />;
      case "reader":
        return <ReaderRe />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center mb-6">कृपया अपनी भूमिका चुनें</h2>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        {buttons.map((btn) => (
          <button
            key={btn.id}
            onClick={() => setSelected(btn.id)}
            className={`border rounded-xl p-4 text-center shadow-md transition-all duration-300 flex-1
              ${
                selected === btn.id
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-blue-100"
              }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="mt-8">{renderComponent()}</div>
    </div>
  );
};

export default Donate;
