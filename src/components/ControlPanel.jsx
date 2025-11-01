import React from "react";

export default function ControlPanel({
  inputValues,
  setInputValues,
  handleArrayInput,
  algo,
  setAlgo,
  handleSort,
  sorting,
}) {
  return (
    <div className="flex flex-wrap justify-center items-center gap-4 bg-white shadow-md rounded-2xl p-4 w-full max-w-2xl">
      <input
        type="text"
        placeholder="Enter values e.g. 5,2,9,1"
        value={inputValues}
        onChange={(e) => setInputValues(e.target.value)}
        className="border p-2 rounded w-56 text-center focus:outline-blue-500"
      />
      <button
        onClick={handleArrayInput}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Set Array
      </button>
      <select
        value={algo}
        onChange={(e) => setAlgo(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="bubble">Bubble Sort</option>
        <option value="insertion">Insertion Sort</option>
        <option value="merge">Merge Sort</option>
        <option value="quick">Quick Sort</option>
      </select>
      <button
        onClick={handleSort}
        disabled={sorting}
        className={`px-4 py-2 rounded text-white ${
          sorting ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {sorting ? "Sorting..." : "Start Sorting"}
      </button>
    </div>
  );
}
