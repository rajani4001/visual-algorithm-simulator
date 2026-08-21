export function getMergeSortSteps(arr, order = 'asc') {
  const steps = [];
  const a = [...arr];
  const shouldTakeLeft = (lv, rv) => order === 'asc' ? lv <= rv : lv >= rv;

  function merge(arr, l, m, r) {
    const L = arr.slice(l, m + 1);
    const R = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < L.length && j < R.length) {
      steps.push({ array: [...arr], comparing: [l + i, m + 1 + j] });
      if (shouldTakeLeft(L[i], R[j])) arr[k++] = L[i++];
      else arr[k++] = R[j++];
      steps.push({ array: [...arr], merging: [k - 1] });
    }
    while (i < L.length) { arr[k++] = L[i++]; steps.push({ array: [...arr], merging: [k-1] }); }
    while (j < R.length) { arr[k++] = R[j++]; steps.push({ array: [...arr], merging: [k-1] }); }
  }

  function mergeSort(arr, l, r) {
    if (l < r) {
      const m = Math.floor((l + r) / 2);
      mergeSort(arr, l, m);
      mergeSort(arr, m + 1, r);
      merge(arr, l, m, r);
    }
  }

  mergeSort(a, 0, a.length - 1);
  steps.push({ array: [...a], comparing: [], sorted: Array.from({length: a.length}, (_, k) => k) });
  return steps;
}
