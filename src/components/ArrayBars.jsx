import React from "react";

export default function ArrayBars({ array, colors }) {
  if (!array || array.length === 0)
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-2xl shadow-inner w-full max-w-3xl">
        <p className="text-gray-500 italic">Enter array values to visualize</p>
      </div>
    );

  // ✅ Find max value to normalize heights
  const maxVal = Math.max(...array);
  const maxHeight = 220; // px → keeps it visually nice
  const scale = maxHeight / maxVal; // ensures tallest bar fits container

  return (
    <div className="flex items-end justify-center gap-2 h-64 bg-gray-100 p-4 rounded-2xl shadow-inner w-full max-w-3xl">
      {array.map((value, idx) => {
        const height = value * scale; // scaled height
        return (
          <div
            key={idx}
            className="flex flex-col items-center justify-end"
            style={{ width: `${100 / array.length - 2}%` }}
          >
            {/* ✅ Value label above bar */}
            <span className="text-sm font-semibold text-gray-800 mb-1">
              {value}
            </span>

            {/* ✅ Bar with dynamic height + color */}
            <div
              className="rounded-t-lg transition-all duration-200 ease-in-out"
              style={{
                height: `${height}px`,
                width: "100%",
                backgroundColor: colors[idx] || "#3B82F6", // fallback blue
              }}
            ></div>
          </div>
        );
      })}
    </div>
  );
}
