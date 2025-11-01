export const mergeSort = async (arr, setArray, sleep) => {
  async function merge(start, mid, end) {
    const left = arr.slice(start, mid);
    const right = arr.slice(mid, end);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      arr[k++] = left[i] < right[j] ? left[i++] : right[j++];
      setArray([...arr]);
      await sleep(400);
    }
    while (i < left.length) {
      arr[k++] = left[i++];
      setArray([...arr]);
      await sleep(400);
    }
    while (j < right.length) {
      arr[k++] = right[j++];
      setArray([...arr]);
      await sleep(400);
    }
  }

  async function divide(start, end) {
    if (end - start < 2) return;
    const mid = Math.floor((start + end) / 2);
    await divide(start, mid);
    await divide(mid, end);
    await merge(start, mid, end);
  }

  await divide(0, arr.length);
};

