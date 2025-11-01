export const insertionSort = async (arr, setArray, sleep) => {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
      setArray([...arr]);
      await sleep(400);
    }
    arr[j + 1] = key;
    setArray([...arr]);
    await sleep(400);
  }
};
