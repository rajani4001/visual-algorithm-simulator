// ─────────────────────────────────────────
//  ASCENDING versions (array sorted low→high)
// ─────────────────────────────────────────

export function getLinearSearchSteps(arr, target) {
  const steps = [];
  for (let i = 0; i < arr.length; i++) {
    const found = arr[i] === target ? i : null;
    steps.push({ comparing: [i], found, done: arr[i] === target });
    if (arr[i] === target) break;
  }
  if (!steps.some(s => s.done))
    steps.push({ comparing: [], found: -1, done: true, notFound: true });
  return steps;
}

export function getBinarySearchSteps(arr, target) {
  const steps = [];
  let l = 0, h = arr.length - 1;
  while (l <= h) {
    const mid = Math.floor((l + h) / 2);
    steps.push({ low: l, high: h, mid, comparing: [mid], found: arr[mid] === target ? mid : null });
    if (arr[mid] === target) { steps[steps.length - 1].done = true; break; }
    else if (arr[mid] < target) l = mid + 1;
    else h = mid - 1;
  }
  if (!steps.some(s => s.done))
    steps.push({ comparing: [], found: -1, done: true, notFound: true });
  return steps;
}

export function getJumpSearchSteps(arr, target) {
  const steps = [];
  const n = arr.length;
  const step = Math.floor(Math.sqrt(n));
  let prev = 0;
  while (prev < n && arr[Math.min(prev + step, n) - 1] < target) {
    const block = Math.min(prev + step, n) - 1;
    steps.push({ comparing: [block], range: [prev, block] });
    prev += step;
  }
  const end = Math.min(prev + step, n);
  for (let i = prev; i < end; i++) {
    steps.push({ comparing: [i], range: [prev, end - 1] });
    if (arr[i] === target) {
      steps[steps.length - 1].found = i;
      steps[steps.length - 1].done = true;
      break;
    }
  }
  if (!steps.some(s => s.done))
    steps.push({ comparing: [], found: -1, done: true, notFound: true });
  return steps;
}

export function getInterpolationSearchSteps(arr, target) {
  const steps = [];
  let l = 0, h = arr.length - 1;
  while (l <= h && target >= arr[l] && target <= arr[h]) {
    if (arr[h] === arr[l]) {
      steps.push({ low: l, high: h, comparing: [l], found: arr[l] === target ? l : null, done: arr[l] === target });
      break;
    }
    const pos = l + Math.floor(((target - arr[l]) * (h - l)) / (arr[h] - arr[l]));
    const clampedPos = Math.max(l, Math.min(h, pos));
    steps.push({ low: l, high: h, comparing: [clampedPos], found: arr[clampedPos] === target ? clampedPos : null });
    if (arr[clampedPos] === target) { steps[steps.length - 1].done = true; break; }
    else if (arr[clampedPos] < target) l = clampedPos + 1;
    else h = clampedPos - 1;
  }
  if (!steps.some(s => s.done))
    steps.push({ comparing: [], found: -1, done: true, notFound: true });
  return steps;
}

// ─────────────────────────────────────────
//  DESCENDING versions (array sorted high→low)
//  All comparisons are flipped: < becomes >
// ─────────────────────────────────────────

// Linear search works the same regardless of order
export function getLinearSearchDescSteps(arr, target) {
  return getLinearSearchSteps(arr, target);
}

// Binary search — flip the comparison direction
export function getBinarySearchDescSteps(arr, target) {
  const steps = [];
  let l = 0, h = arr.length - 1;
  while (l <= h) {
    const mid = Math.floor((l + h) / 2);
    steps.push({ low: l, high: h, mid, comparing: [mid], found: arr[mid] === target ? mid : null });
    if (arr[mid] === target) { steps[steps.length - 1].done = true; break; }
    // Descending: if arr[mid] > target, target is in right half
    else if (arr[mid] > target) l = mid + 1;
    else h = mid - 1;
  }
  if (!steps.some(s => s.done))
    steps.push({ comparing: [], found: -1, done: true, notFound: true });
  return steps;
}

// Jump search — flip the block-skip condition
export function getJumpSearchDescSteps(arr, target) {
  const steps = [];
  const n = arr.length;
  const step = Math.floor(Math.sqrt(n));
  let prev = 0;
  // In descending array, skip blocks while arr[block] > target
  while (prev < n && arr[Math.min(prev + step, n) - 1] > target) {
    const block = Math.min(prev + step, n) - 1;
    steps.push({ comparing: [block], range: [prev, block] });
    prev += step;
  }
  const end = Math.min(prev + step, n);
  for (let i = prev; i < end; i++) {
    steps.push({ comparing: [i], range: [prev, end - 1] });
    if (arr[i] === target) {
      steps[steps.length - 1].found = i;
      steps[steps.length - 1].done = true;
      break;
    }
  }
  if (!steps.some(s => s.done))
    steps.push({ comparing: [], found: -1, done: true, notFound: true });
  return steps;
}

// Interpolation search — flip the boundary condition and direction
export function getInterpolationSearchDescSteps(arr, target) {
  const steps = [];
  let l = 0, h = arr.length - 1;
  // Descending: arr[l] >= arr[h], target must be between arr[h] and arr[l]
  while (l <= h && target <= arr[l] && target >= arr[h]) {
    if (arr[l] === arr[h]) {
      steps.push({ low: l, high: h, comparing: [l], found: arr[l] === target ? l : null, done: arr[l] === target });
      break;
    }
    // Interpolation formula flipped for descending
    const pos = l + Math.floor(((arr[l] - target) * (h - l)) / (arr[l] - arr[h]));
    const clampedPos = Math.max(l, Math.min(h, pos));
    steps.push({ low: l, high: h, comparing: [clampedPos], found: arr[clampedPos] === target ? clampedPos : null });
    if (arr[clampedPos] === target) { steps[steps.length - 1].done = true; break; }
    // In descending: if arr[pos] > target, target is to the right
    else if (arr[clampedPos] > target) l = clampedPos + 1;
    else h = clampedPos - 1;
  }
  if (!steps.some(s => s.done))
    steps.push({ comparing: [], found: -1, done: true, notFound: true });
  return steps;
}
