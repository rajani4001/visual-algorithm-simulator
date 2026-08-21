export const searchingAlgorithms = {
  linear: {
    name: 'Linear Search',
    description: 'Linear Search is the simplest searching algorithm that checks each element of the array one by one from the beginning until the target element is found or the entire array has been searched. It does not require the array to be sorted and works on any type of data. Although it is easy to implement, it is inefficient for large datasets because in the worst case it must examine every element.',
    timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `LinearSearch(arr, n, target):
  for i = 0 to n-1:
    if arr[i] == target:
      return i       // element found at index i
  return -1          // element not found`,
    code: {
      cpp: `int linearSearch(int arr[], int n, int target) {
  for (int i = 0; i < n; i++) {
    if (arr[i] == target)
      return i;   // found
  }
  return -1;      // not found
}`,
      java: `int linearSearch(int[] arr, int target) {
  for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target)
      return i;
  }
  return -1;
}`,
      python: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i    # found at index i
    return -1           # not found`,
      javascript: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`,
    },
  },

  binary: {
    name: 'Binary Search',
    description: 'Binary Search is an efficient algorithm for finding an element in a sorted array. It works by repeatedly dividing the search interval in half. It compares the target with the middle element: if equal, the search is done; if the target is smaller, it searches the left half; if larger, it searches the right half. This halving process continues until the element is found or the interval becomes empty. It requires the array to be sorted and is much faster than linear search for large datasets.',
    timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `BinarySearch(arr, n, target):
  low = 0
  high = n - 1
  while low <= high:
    mid = (low + high) / 2
    if arr[mid] == target:
      return mid          // found
    else if arr[mid] < target:
      low = mid + 1       // search right half
    else:
      high = mid - 1      // search left half
  return -1               // not found`,
    code: {
      cpp: `int binarySearch(int arr[], int n, int target) {
  int low = 0, high = n - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      java: `int binarySearch(int[] arr, int target) {
  int low = 0, high = arr.length - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
      python: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid          # found
        elif arr[mid] < target:
            low = mid + 1       # search right half
        else:
            high = mid - 1      # search left half
    return -1                   # not found`,
      javascript: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
    },
  },

  jump: {
    name: 'Jump Search',
    description: 'Jump Search is designed for sorted arrays and improves on linear search by jumping ahead by a fixed number of steps (√n) instead of checking every element. It first jumps forward until it finds a block where the target could exist (arr[block] >= target), then performs a linear search within that block. The optimal jump size is √n, giving a time complexity of O(√n). It is better than linear search but slower than binary search.',
    timeComplexity: { best: 'O(1)', average: 'O(√n)', worst: 'O(√n)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `JumpSearch(arr, n, target):
  step = √n
  prev = 0

  // Jump forward to find the block
  while arr[min(step, n)-1] < target:
    prev = step
    step += √n
    if prev >= n: return -1

  // Linear search within the block
  while arr[prev] < target:
    prev++
    if prev == min(step, n): return -1

  if arr[prev] == target: return prev
  return -1`,
    code: {
      cpp: `int jumpSearch(int arr[], int n, int target) {
  int step = sqrt(n);
  int prev = 0;
  while (arr[min(step, n) - 1] < target) {
    prev = step;
    step += sqrt(n);
    if (prev >= n) return -1;
  }
  while (arr[prev] < target) {
    prev++;
    if (prev == min(step, n)) return -1;
  }
  return (arr[prev] == target) ? prev : -1;
}`,
      java: `int jumpSearch(int[] arr, int target) {
  int n = arr.length;
  int step = (int) Math.sqrt(n);
  int prev = 0;
  while (arr[Math.min(step, n) - 1] < target) {
    prev = step;
    step += (int) Math.sqrt(n);
    if (prev >= n) return -1;
  }
  while (arr[prev] < target) {
    prev++;
    if (prev == Math.min(step, n)) return -1;
  }
  return (arr[prev] == target) ? prev : -1;
}`,
      python: `import math

def jump_search(arr, target):
    n = len(arr)
    step = int(math.sqrt(n))
    prev = 0
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1
    while arr[prev] < target:
        prev += 1
        if prev == min(step, n):
            return -1
    return prev if arr[prev] == target else -1`,
      javascript: `function jumpSearch(arr, target) {
  const n = arr.length;
  const step = Math.floor(Math.sqrt(n));
  let prev = 0, curr = step;
  while (arr[Math.min(curr, n) - 1] < target) {
    prev = curr;
    curr += step;
    if (prev >= n) return -1;
  }
  while (arr[prev] < target) {
    prev++;
    if (prev === Math.min(curr, n)) return -1;
  }
  return arr[prev] === target ? prev : -1;
}`,
    },
  },

  interpolation: {
    name: 'Interpolation Search',
    description: 'Interpolation Search is an improved variant of Binary Search for uniformly distributed sorted arrays. Instead of always checking the middle element, it estimates the probable position of the target using a mathematical interpolation formula: pos = low + ((target - arr[low]) × (high - low)) / (arr[high] - arr[low]). This formula works like a phone book search — if you are looking for a name starting with "Z", you open near the end. It achieves O(log log n) average time for uniform distributions but degrades to O(n) for non-uniform data.',
    timeComplexity: { best: 'O(1)', average: 'O(log log n)', worst: 'O(n)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `InterpolationSearch(arr, n, target):
  low = 0, high = n - 1
  while low <= high and target >= arr[low] and target <= arr[high]:
    // Estimate position using interpolation formula
    pos = low + ((target - arr[low]) × (high - low))
                / (arr[high] - arr[low])
    if arr[pos] == target:
      return pos
    else if arr[pos] < target:
      low = pos + 1    // search right part
    else:
      high = pos - 1   // search left part
  return -1`,
    code: {
      cpp: `int interpolationSearch(int arr[], int n, int target) {
  int low = 0, high = n - 1;
  while (low <= high && target >= arr[low] && target <= arr[high]) {
    int pos = low + ((long long)(target - arr[low]) *
              (high - low)) / (arr[high] - arr[low]);
    if (arr[pos] == target) return pos;
    else if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }
  return -1;
}`,
      java: `int interpolationSearch(int[] arr, int target) {
  int low = 0, high = arr.length - 1;
  while (low <= high && target >= arr[low] && target <= arr[high]) {
    int pos = low + ((target - arr[low]) * (high - low))
              / (arr[high] - arr[low]);
    if (arr[pos] == target) return pos;
    else if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }
  return -1;
}`,
      python: `def interpolation_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high and target >= arr[low] and target <= arr[high]:
        # Interpolation formula
        pos = low + ((target - arr[low]) * (high - low)
              // (arr[high] - arr[low]))
        if arr[pos] == target:
            return pos
        elif arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1
    return -1`,
      javascript: `function interpolationSearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high && target >= arr[low] && target <= arr[high]) {
    const pos = low + Math.floor(
      ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
    );
    if (arr[pos] === target) return pos;
    else if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }
  return -1;
}`,
    },
  },
};
