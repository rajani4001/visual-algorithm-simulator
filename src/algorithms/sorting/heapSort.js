export function getHeapSortSteps(arr, order = 'asc') {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  // asc uses max-heap; desc uses min-heap
  const isBetter = (child, parent) => order === 'asc' ? child > parent : child < parent;

  function heapify(arr, size, i) {
    let best = i, l = 2*i+1, r = 2*i+2;
    steps.push({ array: [...arr], comparing: [i, l < size ? l : i, r < size ? r : i] });
    if (l < size && isBetter(arr[l], arr[best])) best = l;
    if (r < size && isBetter(arr[r], arr[best])) best = r;
    if (best !== i) {
      [arr[i], arr[best]] = [arr[best], arr[i]];
      steps.push({ array: [...arr], swapped: [i, best] });
      heapify(arr, size, best);
    }
  }

  for (let i = Math.floor(n/2)-1; i >= 0; i--) heapify(a, n, i);
  for (let i = n-1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    steps.push({ array: [...a], swapped: [0, i], sorted: Array.from({length: n-i}, (_, k) => n-1-k) });
    heapify(a, i, 0);
  }
  steps.push({ array: [...a], comparing: [], sorted: Array.from({length: n}, (_, k) => k) });
  return steps;
}
