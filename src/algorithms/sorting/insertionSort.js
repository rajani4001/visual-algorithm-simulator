export function getInsertionSortSteps(arr, order = 'asc') {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const outOfOrder = (prev, curr) => order === 'asc' ? prev > curr : prev < curr;

  for (let i = 1; i < n; i++) {
    let j = i;
    steps.push({ array: [...a], comparing: [j], key: j });
    while (j > 0 && outOfOrder(a[j - 1], a[j])) {
      steps.push({ array: [...a], comparing: [j - 1, j] });
      [a[j], a[j - 1]] = [a[j - 1], a[j]];
      steps.push({ array: [...a], swapped: [j, j - 1] });
      j--;
    }
  }
  steps.push({ array: [...a], comparing: [], sorted: Array.from({length: n}, (_, k) => k) });
  return steps;
}
