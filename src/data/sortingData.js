export const sortingAlgorithms = {
  bubble: {
    name: 'Bubble Sort',
    description: 'Bubble Sort is the simplest sorting algorithm that works by repeatedly comparing adjacent elements and swapping them if they are in the wrong order. In each pass, the largest unsorted element "bubbles up" to its correct position at the end of the array. This process repeats until no swaps are needed, meaning the array is fully sorted. It is easy to understand and implement but inefficient for large datasets.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `BubbleSort(arr, n):
  for i = 0 to n-2:
    swapped = false
    for j = 0 to n-i-2:
      if arr[j] > arr[j+1]:
        swap(arr[j], arr[j+1])
        swapped = true
    if swapped == false:
      break   // array already sorted`,
    code: {
      cpp: `void bubbleSort(int arr[], int n) {
  for (int i = 0; i < n - 1; i++) {
    bool swapped = false;
    for (int j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr[j], arr[j + 1]);
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }
}`,
      java: `void bubbleSort(int[] arr) {
  int n = arr.length;
  for (int i = 0; i < n - 1; i++) {
    boolean swapped = false;
    for (int j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        int temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swapped = true;
      }
    }
    if (!swapped) break;
  }
}`,
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break  # already sorted`,
      javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}`,
    },
  },

  selection: {
    name: 'Selection Sort',
    description: 'Selection Sort divides the array into two parts: a sorted portion on the left and an unsorted portion on the right. In each pass, it finds the minimum element from the unsorted portion and places it at the beginning of the unsorted portion. This continues until the entire array is sorted. It performs the minimum number of swaps (O(n)) but always makes O(n²) comparisons regardless of input.',
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: false,
    pseudocode: `SelectionSort(arr, n):
  for i = 0 to n-2:
    minIdx = i
    for j = i+1 to n-1:
      if arr[j] < arr[minIdx]:
        minIdx = j
    if minIdx != i:
      swap(arr[i], arr[minIdx])`,
    code: {
      cpp: `void selectionSort(int arr[], int n) {
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx])
        minIdx = j;
    }
    if (minIdx != i)
      swap(arr[i], arr[minIdx]);
  }
}`,
      java: `void selectionSort(int[] arr) {
  int n = arr.length;
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx])
        minIdx = j;
    }
    int temp = arr[minIdx];
    arr[minIdx] = arr[i];
    arr[i] = temp;
  }
}`,
      python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
      javascript: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
    },
  },

  insertion: {
    name: 'Insertion Sort',
    description: 'Insertion Sort builds the sorted array one element at a time. It picks each element from the unsorted part and inserts it into its correct position in the already-sorted part by shifting larger elements one position to the right. It works similarly to how we sort playing cards in our hands. It is very efficient for small datasets and nearly sorted arrays, achieving O(n) time in the best case.',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    pseudocode: `InsertionSort(arr, n):
  for i = 1 to n-1:
    key = arr[i]
    j = i - 1
    while j >= 0 and arr[j] > key:
      arr[j+1] = arr[j]   // shift right
      j = j - 1
    arr[j+1] = key        // insert at correct position`,
    code: {
      cpp: `void insertionSort(int arr[], int n) {
  for (int i = 1; i < n; i++) {
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}`,
      java: `void insertionSort(int[] arr) {
  for (int i = 1; i < arr.length; i++) {
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}`,
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key`,
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
    },
  },

  merge: {
    name: 'Merge Sort',
    description: 'Merge Sort is a divide-and-conquer algorithm that recursively splits the array into two halves, sorts each half independently, and then merges the two sorted halves back into a single sorted array. The merge step compares elements from both halves one by one and places the smaller element first. It guarantees O(n log n) time in all cases and is stable, making it ideal for sorting linked lists and large datasets.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    pseudocode: `MergeSort(arr, left, right):
  if left >= right: return
  mid = (left + right) / 2
  MergeSort(arr, left, mid)
  MergeSort(arr, mid+1, right)
  Merge(arr, left, mid, right)

Merge(arr, left, mid, right):
  copy arr[left..mid] to L[]
  copy arr[mid+1..right] to R[]
  i = 0, j = 0, k = left
  while i < len(L) and j < len(R):
    if L[i] <= R[j]: arr[k++] = L[i++]
    else:            arr[k++] = R[j++]
  copy remaining elements`,
    code: {
      cpp: `void merge(int arr[], int l, int m, int r) {
  int n1 = m - l + 1, n2 = r - m;
  vector<int> L(arr+l, arr+m+1), R(arr+m+1, arr+r+1);
  int i = 0, j = 0, k = l;
  while (i < n1 && j < n2)
    arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
  while (i < n1) arr[k++] = L[i++];
  while (j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
  if (l < r) {
    int m = (l + r) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
  }
}`,
      java: `void mergeSort(int[] arr, int l, int r) {
  if (l < r) {
    int m = (l + r) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
  }
}

void merge(int[] arr, int l, int m, int r) {
  int[] L = Arrays.copyOfRange(arr, l, m + 1);
  int[] R = Arrays.copyOfRange(arr, m + 1, r + 1);
  int i = 0, j = 0, k = l;
  while (i < L.length && j < R.length)
    arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
  while (i < L.length) arr[k++] = L[i++];
  while (j < R.length) arr[k++] = R[j++];
}`,
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    L = merge_sort(arr[:mid])
    R = merge_sort(arr[mid:])
    return merge(L, R)

def merge(L, R):
    result = []
    i = j = 0
    while i < len(L) and j < len(R):
        if L[i] <= R[j]:
            result.append(L[i]); i += 1
        else:
            result.append(R[j]); j += 1
    result.extend(L[i:])
    result.extend(R[j:])
    return result`,
      javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const L = mergeSort(arr.slice(0, mid));
  const R = mergeSort(arr.slice(mid));
  return merge(L, R);
}

function merge(L, R) {
  const result = [];
  let i = 0, j = 0;
  while (i < L.length && j < R.length)
    result.push(L[i] <= R[j] ? L[i++] : R[j++]);
  return result.concat(L.slice(i)).concat(R.slice(j));
}`,
    },
  },

  quick: {
    name: 'Quick Sort',
    description: 'Quick Sort is a highly efficient divide-and-conquer sorting algorithm. It selects a pivot element and partitions the array into two sub-arrays: elements less than the pivot go to the left, and elements greater go to the right. It then recursively sorts both sub-arrays. Quick Sort is generally faster in practice than other O(n log n) algorithms due to good cache performance, but its worst case is O(n²) when the pivot is always the smallest or largest element.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    stable: false,
    pseudocode: `QuickSort(arr, low, high):
  if low < high:
    pivotIdx = Partition(arr, low, high)
    QuickSort(arr, low, pivotIdx - 1)
    QuickSort(arr, pivotIdx + 1, high)

Partition(arr, low, high):
  pivot = arr[high]
  i = low - 1
  for j = low to high-1:
    if arr[j] <= pivot:
      i++
      swap(arr[i], arr[j])
  swap(arr[i+1], arr[high])
  return i + 1`,
    code: {
      cpp: `int partition(int arr[], int low, int high) {
  int pivot = arr[high];
  int i = low - 1;
  for (int j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      swap(arr[i], arr[j]);
    }
  }
  swap(arr[i + 1], arr[high]);
  return i + 1;
}

void quickSort(int arr[], int low, int high) {
  if (low < high) {
    int pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`,
      java: `int partition(int[] arr, int low, int high) {
  int pivot = arr[high];
  int i = low - 1;
  for (int j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
    }
  }
  int temp = arr[i+1]; arr[i+1] = arr[high]; arr[high] = temp;
  return i + 1;
}

void quickSort(int[] arr, int low, int high) {
  if (low < high) {
    int pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`,
      python: `def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
    },
  },

  heap: {
    name: 'Heap Sort',
    description: 'Heap Sort uses a binary heap data structure to sort elements. It first builds a Max-Heap from the array (where the largest element is at the root), then repeatedly extracts the maximum element from the heap and places it at the end of the array. After each extraction, it restores the heap property using the heapify operation. Heap Sort guarantees O(n log n) in all cases and sorts in-place, but it is not stable.',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(1)',
    stable: false,
    pseudocode: `HeapSort(arr, n):
  // Step 1: Build Max-Heap
  for i = n/2 - 1 down to 0:
    Heapify(arr, n, i)

  // Step 2: Extract elements one by one
  for i = n-1 down to 1:
    swap(arr[0], arr[i])   // move max to end
    Heapify(arr, i, 0)     // restore heap

Heapify(arr, n, i):
  largest = i
  left  = 2*i + 1
  right = 2*i + 2
  if left < n and arr[left] > arr[largest]:  largest = left
  if right < n and arr[right] > arr[largest]: largest = right
  if largest != i:
    swap(arr[i], arr[largest])
    Heapify(arr, n, largest)`,
    code: {
      cpp: `void heapify(int arr[], int n, int i) {
  int largest = i, l = 2*i+1, r = 2*i+2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest != i) {
    swap(arr[i], arr[largest]);
    heapify(arr, n, largest);
  }
}

void heapSort(int arr[], int n) {
  // Build max heap
  for (int i = n/2 - 1; i >= 0; i--)
    heapify(arr, n, i);
  // Extract elements
  for (int i = n - 1; i > 0; i--) {
    swap(arr[0], arr[i]);
    heapify(arr, i, 0);
  }
}`,
      java: `void heapify(int[] arr, int n, int i) {
  int largest = i, l = 2*i+1, r = 2*i+2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest != i) {
    int temp = arr[i]; arr[i] = arr[largest]; arr[largest] = temp;
    heapify(arr, n, largest);
  }
}

void heapSort(int[] arr) {
  int n = arr.length;
  for (int i = n/2 - 1; i >= 0; i--) heapify(arr, n, i);
  for (int i = n - 1; i > 0; i--) {
    int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;
    heapify(arr, i, 0);
  }
}`,
      python: `def heapify(arr, n, i):
    largest = i
    l, r = 2*i + 1, 2*i + 2
    if l < n and arr[l] > arr[largest]: largest = l
    if r < n and arr[r] > arr[largest]: largest = r
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)

def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)`,
      javascript: `function heapify(arr, n, i) {
  let largest = i, l = 2*i+1, r = 2*i+2;
  if (l < n && arr[l] > arr[largest]) largest = l;
  if (r < n && arr[r] > arr[largest]) largest = r;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}

function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n/2) - 1; i >= 0; i--) heapify(arr, n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
  return arr;
}`,
    },
  },
};
