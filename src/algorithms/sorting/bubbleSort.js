// order: 'asc' = small→large, 'desc' = large→small
export function getBubbleSortSteps(arr, order = 'asc') {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const shouldSwap = (x, y) => order === 'asc' ? x > y : x < y;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ array: [...a], comparing: [j, j + 1], sorted: Array.from({length: i}, (_, k) => n-1-k) });
      if (shouldSwap(a[j], a[j + 1])) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({ array: [...a], swapped: [j, j + 1], sorted: Array.from({length: i}, (_, k) => n-1-k) });
      }
    }
  }
  steps.push({ array: [...a], comparing: [], sorted: Array.from({length: n}, (_, k) => k) });
  return steps;
}
