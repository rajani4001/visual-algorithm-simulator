export function getQuickSortSteps(arr, order = 'asc') {
  const steps = [];
  const a = [...arr];
  const shouldSwap = (val, pivot) => order === 'asc' ? val <= pivot : val >= pivot;

  function partition(arr, l, h) {
    const pivot = arr[h];
    let i = l - 1;
    for (let j = l; j < h; j++) {
      steps.push({ array: [...arr], comparing: [j, h], pivot: h });
      if (shouldSwap(arr[j], pivot)) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({ array: [...arr], swapped: [i, j], pivot: h });
      }
    }
    [arr[i + 1], arr[h]] = [arr[h], arr[i + 1]];
    steps.push({ array: [...arr], swapped: [i + 1, h] });
    return i + 1;
  }

  function quickSort(arr, l, h) {
    if (l < h) {
      const p = partition(arr, l, h);
      quickSort(arr, l, p - 1);
      quickSort(arr, p + 1, h);
    }
  }

  quickSort(a, 0, a.length - 1);
  steps.push({ array: [...a], comparing: [], sorted: Array.from({length: a.length}, (_, k) => k) });
  return steps;
}
