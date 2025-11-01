import React from "react";

export default function InfoCard({ info }) {
  if (!info) return null;
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md text-center w-full max-w-2xl">
      <h2 className="text-2xl font-bold text-blue-600 mb-2">{info.name}</h2>
      <p className="text-gray-700 mb-3">{info.description}</p>
      <p className="text-gray-800 font-semibold">
        Time Complexity: <span className="text-blue-600">{info.time}</span>
       
      </p>
      <p className="text-gray-800 font-semibold">
        Space Complexity: <span className="text-blue-600">{info.space}</span>
      </p>

    </div>
  );
}
