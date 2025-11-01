export const algoInfo = {
  bubble: {
    name: "Bubble Sort",
    principle:
      "Repeatedly compare adjacent elements and swap if they are in the wrong order. The largest elements bubble up to the end.",
    time: "O(n²)",
    space: "O(1)",
  },
  insertion: {
    name: "Insertion Sort",
    principle:
      "Builds the sorted array one element at a time by inserting each element into its correct position.",
    time: "O(n²)",
    space: "O(1)",
  },
  merge: {
    name: "Merge Sort",
    principle:
      "Divide the array into halves, sort each half, and merge them together in order.",
    time: "O(n log n)",
    space: "O(n)",
  },
  quick: {
    name: "Quick Sort",
    principle:
      "Select a pivot and partition the array into smaller and larger elements recursively.",
    time: "O(n log n)",
    space: "O(log n)",
  },
};
