// ── N-Queens: two separate solution phases ──
// Returns array of phase objects: { steps, solutionNumber }
// Phase 1 = backtracking until Solution 1 found
// Phase 2 = backtracking from Solution 1 until Solution 2 found
export function getNQueensPhases(n = 4) {
  const phases = [];
  const board = Array.from({ length: n }, () => Array(n).fill(0));
  let currentPhaseSteps = [];

  function isSafe(r, c) {
    for (let i = 0; i < r; i++) if (board[i][c]) return false;
    for (let i = r-1, j = c-1; i >= 0 && j >= 0; i--, j--) if (board[i][j]) return false;
    for (let i = r-1, j = c+1; i >= 0 && j < n; i--, j++) if (board[i][j]) return false;
    return true;
  }

  function solve(row) {
    if (row === n) {
      const sol = board.map(r => [...r]);
      // Mark solution found — end of this phase
      currentPhaseSteps.push({
        board: sol,
        done: true,
        solutionNumber: phases.length + 1,
        message: `🎉 Solution ${phases.length + 1} found!`,
      });
      // Save this phase and start a new one
      phases.push({ steps: currentPhaseSteps, solutionNumber: phases.length + 1, solution: sol });
      currentPhaseSteps = [];
      return;
    }

    for (let col = 0; col < n; col++) {
      currentPhaseSteps.push({
        board: board.map(r => [...r]),
        trying: [row, col],
        message: `Row ${row}: trying column ${col}`,
      });

      if (isSafe(row, col)) {
        board[row][col] = 1;
        currentPhaseSteps.push({
          board: board.map(r => [...r]),
          placed: [row, col],
          message: `✓ Queen placed at (${row}, ${col}) — safe!`,
        });
        solve(row + 1);
        board[row][col] = 0;
        currentPhaseSteps.push({
          board: board.map(r => [...r]),
          backtrack: [row, col],
          message: `↩ Backtracking from (${row}, ${col})`,
        });
      } else {
        currentPhaseSteps.push({
          board: board.map(r => [...r]),
          conflict: [row, col],
          message: `✗ Conflict at (${row}, ${col}) — not safe`,
        });
      }
    }
  }

  solve(0);

  // If there are leftover steps after last solution (shouldn't happen for 4-queens but safety)
  if (currentPhaseSteps.length > 0) {
    phases.push({ steps: currentPhaseSteps, solutionNumber: phases.length + 1, solution: null });
  }

  return phases;
}

// Keep old export for compatibility
export function getNQueensSteps(n = 4) {
  const phases = getNQueensPhases(n);
  return phases.flatMap(p => p.steps);
}

// ── Rat in a Maze: full path with backtracking ──
export function getMazeSteps() {
  const maze = [
    [1, 0, 0, 0, 0],
    [1, 1, 0, 1, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 1],
  ];
  const n = 5;
  const steps = [];
  const sol = Array.from({ length: n }, () => Array(n).fill(0));

  // Directions: down, right, up, left
  const dirs = [[1,0],[0,1],[-1,0],[0,-1]];

  let solved = false;

  function solve(x, y) {
    if (solved) return;

    if (x === n-1 && y === n-1) {
      sol[x][y] = 1;
      steps.push({
        sol: sol.map(r => [...r]), maze,
        current: [x, y], done: true,
        message: '🧀 Rat reached the cheese! Path found!',
      });
      solved = true;
      return;
    }

    if (x < 0 || y < 0 || x >= n || y >= n) return;
    if (maze[x][y] === 0 || sol[x][y] === 1) return;

    sol[x][y] = 1;
    steps.push({
      sol: sol.map(r => [...r]), maze,
      current: [x, y],
      message: `🐭 Moving to (${x}, ${y})`,
    });

    // Try down first, then right, then up, then left
    for (const [dx, dy] of dirs) {
      if (!solved) solve(x + dx, y + dy);
    }

    if (!solved) {
      sol[x][y] = 0;
      steps.push({
        sol: sol.map(r => [...r]), maze,
        backtrack: [x, y],
        message: `↩ Dead end at (${x}, ${y}), backtracking`,
      });
    }
  }

  solve(0, 0);
  return steps;
}

// ── Sudoku Solver: 9×9 board with backtracking ──
export function getSudokuSteps() {
  // A solvable 9×9 puzzle (0 = empty cell)
  const PUZZLE = [
    [5,3,0, 0,7,0, 0,0,0],
    [6,0,0, 1,9,5, 0,0,0],
    [0,9,8, 0,0,0, 0,6,0],

    [8,0,0, 0,6,0, 0,0,3],
    [4,0,0, 8,0,3, 0,0,1],
    [7,0,0, 0,2,0, 0,0,6],

    [0,6,0, 0,0,0, 2,8,0],
    [0,0,0, 4,1,9, 0,0,5],
    [0,0,0, 0,8,0, 0,7,9],
  ];

  const board = PUZZLE.map(r => [...r]);
  const given = PUZZLE.map(r => r.map(v => v !== 0)); // which cells are pre-filled
  const steps = [];

  function isValid(b, row, col, num) {
    // Check row
    for (let c = 0; c < 9; c++) if (b[row][c] === num) return false;
    // Check col
    for (let r = 0; r < 9; r++) if (b[r][col] === num) return false;
    // Check 3×3 box
    const br = Math.floor(row / 3) * 3;
    const bc = Math.floor(col / 3) * 3;
    for (let r = br; r < br + 3; r++)
      for (let c = bc; c < bc + 3; c++)
        if (b[r][c] === num) return false;
    return true;
  }

  function solve(b) {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (b[row][col] !== 0) continue;

        for (let num = 1; num <= 9; num++) {
          steps.push({
            board: b.map(r => [...r]),
            trying: [row, col, num],
            message: `Trying ${num} at (${row}, ${col})`,
          });

          if (isValid(b, row, col, num)) {
            b[row][col] = num;
            steps.push({
              board: b.map(r => [...r]),
              placed: [row, col, num],
              message: `✓ Placed ${num} at (${row}, ${col})`,
            });

            if (solve(b)) return true;

            // Backtrack
            b[row][col] = 0;
            steps.push({
              board: b.map(r => [...r]),
              backtrack: [row, col],
              message: `↩ Backtracking from (${row}, ${col})`,
            });
          } else {
            steps.push({
              board: b.map(r => [...r]),
              conflict: [row, col, num],
              message: `✗ ${num} conflicts at (${row}, ${col})`,
            });
          }
        }
        return false; // no valid number found
      }
    }
    // All cells filled
    steps.push({
      board: b.map(r => [...r]),
      done: true,
      message: '🎉 Sudoku Solved!',
    });
    return true;
  }

  solve(board);
  return { steps, given };
}
