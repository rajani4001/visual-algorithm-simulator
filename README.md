<div align="center">

# 🧠 Visual Algorithm Simulator

### An interactive DSA learning platform built with React + Vite

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com)

**Watch 21+ algorithms come to life with real-time step-by-step animations, built-in quizzes, performance metrics, and code in 4 languages.**

[🚀 Getting Started](#getting-started) · [✨ Features](#features) · [📚 Algorithms](#algorithms-covered) · [🗂️ Project Structure](#project-structure)

</div>

---

## 📌 Overview

Visual Algorithm Simulator is a full-featured educational web application designed to help students, developers, and interview candidates deeply understand Data Structures and Algorithms through interactive visualization.

Instead of just reading about algorithms, users can:
- **Watch** every comparison, swap, and traversal happen in real time
- **Control** the animation speed or step through manually
- **Input** their own data to test edge cases
- **Compare** two algorithms side by side with performance metrics
- **Quiz** themselves after each algorithm
- **Track** their learning progress across all 21+ algorithms

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎬 **Live Animations** | Color-coded step-by-step visualizations for every algorithm |
| 🔢 **Step-by-Step Mode** | Manually step forward/backward through any algorithm |
| ✏️ **Custom Input** | Enter your own arrays and data to test specific cases |
| 📊 **Performance Metrics** | Real-time comparisons, swaps, and step counters |
| ⚖️ **Algorithm Comparison** | Run two sorting algorithms on the same array simultaneously |
| 🧠 **Built-in Quizzes** | 10 MCQ questions per algorithm (210+ total questions) |
| 📈 **Progress Tracking** | Mark algorithms as learned, track quiz scores, saved in localStorage |
| 💻 **4 Language Code** | C++, Java, Python, and JavaScript implementations for every algorithm |
| 📖 **Info Panel** | Description, time/space complexity, pseudocode for each algorithm |
| ↑↓ **Ascending/Descending** | Both sorting and searching support ascending and descending order |
| 🎯 **Result Summary** | Final answer panel shown after each algorithm completes |
| 🌙 **Dark Theme** | Professional dark UI optimized for readability |

---

## 📚 Algorithms Covered

### 🔵 Sorting Algorithms (6)
| Algorithm | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | ❌ |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ |

### 🟢 Searching Algorithms (4)
| Algorithm | Best | Average | Worst | Requires Sorted |
|---|---|---|---|---|
| Linear Search | O(1) | O(n) | O(n) | ❌ |
| Binary Search | O(1) | O(log n) | O(log n) | ✅ |
| Jump Search | O(1) | O(√n) | O(√n) | ✅ |
| Interpolation Search | O(1) | O(log log n) | O(n) | ✅ |

### 🟣 Graph Algorithms (3)
- **BFS** — Breadth-First Search (level-by-level traversal, shortest path in unweighted graphs)
- **DFS** — Depth-First Search (deep traversal, cycle detection)
- **Dijkstra's Algorithm** — Shortest path in weighted graphs with non-negative edges

### 🟤 Tree Traversals (3)
- **Inorder** (Left → Root → Right) — gives sorted output for BST
- **Preorder** (Root → Left → Right) — used for tree copying/serialization
- **Postorder** (Left → Right → Root) — used for tree deletion

### 🟡 Dynamic Programming (3)
- **Fibonacci** — DP tabulation reducing O(2^n) to O(n)
- **0/1 Knapsack** — maximize value within weight capacity
- **LCS** — Longest Common Subsequence for two strings

### 🔴 Backtracking (3)
- **N-Queens** — place N queens on N×N board with no conflicts (shows all solutions)
- **Rat in a Maze** — find path from start to end with backtracking
- **Sudoku Solver** — solve 9×9 Sudoku using constraint satisfaction

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/visual-algorithm-simulator.git

# 2. Navigate to project directory
cd visual-algorithm-simulator

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗂️ Project Structure

```
visual-algorithm-simulator/
├── public/
└── src/
    ├── algorithms/                 # Step generators (pure logic, no UI)
    │   ├── sorting/                # bubbleSort, mergeSort, quickSort, etc.
    │   ├── searching/              # searchSteps (asc + desc versions)
    │   ├── graph/                  # BFS, DFS, Dijkstra steps
    │   ├── tree/                   # inorder, preorder, postorder steps
    │   └── backtracking/           # N-Queens phases, maze, sudoku steps
    │
    ├── components/
    │   ├── Layout/                 # Navbar, PageShell
    │   ├── Visualizer/             # SortingVisualizer, SearchingVisualizer,
    │   │                           # GraphVisualizer, TreeVisualizer,
    │   │                           # DPVisualizer, BacktrackingVisualizer
    │   ├── InfoPanel/              # AlgoInfo (description, complexity, code)
    │   ├── Quiz/                   # QuizPanel (10 MCQs per algorithm)
    │   └── ComplexityChart/        # SVG complexity growth chart
    │
    ├── context/
    │   ├── ThemeContext.jsx         # Dark/light mode
    │   └── ProgressContext.jsx      # Learning progress (localStorage)
    │
    ├── data/                        # Algorithm metadata
    │   ├── sortingData.js           # Descriptions, complexity, pseudocode, code
    │   ├── searchingData.js
    │   ├── graphData.js
    │   ├── treeData.js
    │   ├── dpData.js
    │   ├── backtrackingData.js
    │   └── quizData.js              # 210+ quiz questions
    │
    └── pages/                       # Route-level page components
        ├── HomePage.jsx
        ├── SortingPage.jsx
        ├── SearchingPage.jsx
        ├── GraphPage.jsx
        ├── TreePage.jsx
        ├── DPPage.jsx
        ├── BacktrackingPage.jsx
        ├── ComparisonPage.jsx
        └── ProgressPage.jsx
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | UI framework with hooks |
| **Vite** | 8 | Build tool and dev server |
| **Tailwind CSS** | v4 | Utility-first styling |
| **React Router** | v6 | Client-side routing |
| **Heroicons** | v2 | Icon library |

---

## 🎯 How to Use

1. **Pick a category** from the homepage (Sorting, Searching, Graph, etc.)
2. **Select an algorithm** from the tab bar at the top
3. **Click ▶ Start** to watch the animation
4. Use **Speed slider** to control animation speed
5. Enable **Step Mode** to go one step at a time (← → buttons)
6. Use **Custom Input** to enter your own array
7. Read the **live explanation** box to understand each step
8. Check the **Info panel** for description, complexity, pseudocode, and code
9. Take the **🧠 Quiz** to test your understanding
10. Click **Mark Learned** and track your progress on the **Progress page**

---

## 📊 Stats

- **21+** algorithms implemented
- **6** algorithm categories
- **210+** quiz questions (10 per algorithm)
- **4** programming languages (C++, Java, Python, JavaScript)
- **100%** client-side — no backend required
- **0** external algorithm libraries — all implementations from scratch

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new algorithms
- Improve existing visualizations
- Fix bugs or improve performance
- Enhance the UI/UX

```bash
# Fork the repo, then:
git checkout -b feature/new-algorithm
git commit -m "Add: Floyd-Warshall algorithm"
git push origin feature/new-algorithm
# Open a Pull Request
```

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use it for learning, portfolio, or educational purposes.

---

<div align="center">

**Built with ❤️ using React · Vite · Tailwind CSS**

*If this project helped you, please consider giving it a ⭐ on GitHub!*

</div>
