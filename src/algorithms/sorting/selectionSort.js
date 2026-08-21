export function getSelectionSortSteps(arr, order = 'asc') {
  const steps = [];
  const a = [...arr];
  const n = a.length;
  const sorted = [];
  // asc: find min each pass; desc: find max each pass
  const isBetter = (val, best) => order === 'asc' ? val < best : val > best;

  for (let i = 0; i < n - 1; i++) {
    let bestIdx = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({ array: [...a], comparing: [bestIdx, j], minIdx: bestIdx, sorted: [...sorted] });
      if (isBetter(a[j], a[bestIdx])) bestIdx = j;
    }
    if (bestIdx !== i) {
      [a[i], a[bestIdx]] = [a[bestIdx], a[i]];
      steps.push({ array: [...a], swapped: [i, bestIdx], sorted: [...sorted] });
    }
    sorted.push(i);
  }
  sorted.push(n - 1);
  steps.push({ array: [...a], comparing: [], sorted: [...sorted] });
  return steps;
}
