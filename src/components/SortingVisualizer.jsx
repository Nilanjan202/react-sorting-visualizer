import React, { useState, useEffect } from "react";
import { algoInfo } from "../data/algoInfo";
import ControlPanel from "./ControlPanel";
import ArrayBars from "./ArrayBars";
import InfoCard from "./InfoCard";

export default function SortingVisualizer() {
  const [array, setArray] = useState([]);
  const [colors, setColors] = useState([]);
  const [inputValues, setInputValues] = useState("");
  const [algo, setAlgo] = useState("bubble");
  const [sorting, setSorting] = useState(false);
  const [info, setInfo] = useState(algoInfo["bubble"]);

  // 🔹 You can easily adjust the overall animation speed here
  const ANIMATION_SPEED = 250; // milliseconds (increase = slower)
  const sleep = (ms = ANIMATION_SPEED) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  //  Handle array input
  const handleArrayInput = () => {
    const values = inputValues
      .split(",")
      .map((v) => Number(v.trim()))
      .filter((v) => !isNaN(v));
    if (values.length === 0) {
      alert("Please enter some numbers!");
      return;
    }
    if (values.length > 20) {
      alert("Array size must be ≤ 20!");
      return;
    }
    setArray(values);
    setColors(new Array(values.length).fill("#3B82F6"));
  };

  //  Sorting handler with 4 algorithms
  const handleSort = async () => {
    if (sorting || array.length === 0) return;
    setSorting(true);

    const arr = [...array];
    const cols = [...colors];

    const markSorted = async () => {
      for (let i = 0; i < arr.length; i++) {
        cols[i] = "#22C55E";
        setColors([...cols]);
        await sleep(100); // slower marking
      }
    };

    // ----------- Bubble Sort -----------
    if (algo === "bubble") {
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          cols[j] = cols[j + 1] = "#F97316"; // orange compare
          setColors([...cols]);
          await sleep(300);

          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            setArray([...arr]);
            await sleep(250);
          }

          cols[j] = cols[j + 1] = "#3B82F6";
        }
        cols[arr.length - i - 1] = "#22C55E";
      }
      setColors([...cols]);
    }

    // ----------- Insertion Sort -----------
    else if (algo === "insertion") {
      for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        cols[i] = "#F97316";
        setColors([...cols]);
        await sleep(300);

        while (j >= 0 && arr[j] > key) {
          arr[j + 1] = arr[j];
          setArray([...arr]);
          j--;
          await sleep(200);
        }
        arr[j + 1] = key;
        setArray([...arr]);
        cols[i] = "#3B82F6";
      }
      await markSorted();
    }

    // ----------- Merge Sort -----------
    else if (algo === "merge") {
      async function mergeSortHelper(arr, l, r) {
        if (l >= r) return;
        const m = Math.floor((l + r) / 2);
        await mergeSortHelper(arr, l, m);
        await mergeSortHelper(arr, m + 1, r);
        await merge(arr, l, m, r);
      }

      async function merge(arr, l, m, r) {
        let n1 = m - l + 1;
        let n2 = r - m;
        let left = arr.slice(l, m + 1);
        let right = arr.slice(m + 1, r + 1);
        let i = 0,
          j = 0,
          k = l;

        while (i < n1 && j < n2) {
          cols[k] = "#F97316"; // comparing
          setColors([...cols]);
          await sleep(300);

          if (left[i] <= right[j]) {
            arr[k] = left[i++];
          } else {
            arr[k] = right[j++];
          }

          setArray([...arr]);
          cols[k] = "#3B82F6";
          k++;
        }

        while (i < n1) {
          arr[k] = left[i++];
          setArray([...arr]);
          k++;
          await sleep(200);
        }
        while (j < n2) {
          arr[k] = right[j++];
          setArray([...arr]);
          k++;
          await sleep(200);
        }
      }

      await mergeSortHelper(arr, 0, arr.length - 1);
      await markSorted();
    }

    // ----------- Quick Sort -----------
    else if (algo === "quick") {
      async function quickSortHelper(arr, low, high) {
        if (low < high) {
          const pi = await partition(arr, low, high);
          await quickSortHelper(arr, low, pi - 1);
          await quickSortHelper(arr, pi + 1, high);
        }
      }

      async function partition(arr, low, high) {
        let pivot = arr[high];
        cols[high] = "#F97316"; // pivot
        setColors([...cols]);
        await sleep(300);
        let i = low - 1;

        for (let j = low; j < high; j++) {
          cols[j] = "#F59E0B";
          setColors([...cols]);
          await sleep(200);

          if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            setArray([...arr]);
            await sleep(200);
          }
          cols[j] = "#3B82F6";
        }

        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        setArray([...arr]);
        cols[high] = "#3B82F6";
        await sleep(250);
        return i + 1;
      }

      await quickSortHelper(arr, 0, arr.length - 1);
      await markSorted();
    }

    setSorting(false);
  };

  //  Info card update
  useEffect(() => setInfo(algoInfo[algo]), [algo]);

  return (
    <div className="flex flex-col items-center p-6 space-y-6 min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-900">
      <h1 className="text-3xl font-extrabold text-blue-400 text-center">
        Sorting Algorithm Visualizer
      </h1>

      <ControlPanel
        inputValues={inputValues}
        setInputValues={setInputValues}
        handleArrayInput={handleArrayInput}
        algo={algo}
        setAlgo={setAlgo}
        handleSort={handleSort}
        sorting={sorting}
      />

      <ArrayBars array={array} colors={colors} />

      <InfoCard info={info} />
    </div>
  );
}
