export const backtrackingAlgorithms = {
  nqueens: {
    name: 'N-Queens Problem',
    description: 'The N-Queens Problem asks: how to place N queens on an N×N chessboard such that no two queens attack each other? Two queens attack each other if they are in the same row, same column, or same diagonal. The backtracking algorithm tries placing a queen in each column of the current row. If a placement is safe, it moves to the next row. If no safe column exists, it backtracks to the previous row and tries the next column. For 4-Queens, there are exactly 2 solutions. This problem demonstrates the power of backtracking to systematically explore all possibilities.',
    timeComplexity: { best: 'O(N!)', average: 'O(N!)', worst: 'O(N!)' },
    spaceComplexity: 'O(N)',
    stable: true,
    pseudocode: `NQueens(board, row, N):
  if row == N:
    solution found! print board
    return

  for col = 0 to N-1:
    if isSafe(board, row, col):
      board[row][col] = 'Q'     // place queen
      NQueens(board, row+1, N)  // recurse next row
      board[row][col] = '.'     // backtrack (remove queen)

isSafe(board, row, col):
  // Check column above
  for i = 0 to row-1:
    if board[i][col] == 'Q': return false
  // Check upper-left diagonal
  for i,j = row-1,col-1 while valid:
    if board[i][j] == 'Q': return false
  // Check upper-right diagonal
  for i,j = row-1,col+1 while valid:
    if board[i][j] == 'Q': return false
  return true`,
    code: {
      cpp: `bool isSafe(vector<string>& board, int row, int col, int n) {
  // Check column
  for (int i = 0; i < row; i++)
    if (board[i][col] == 'Q') return false;
  // Check upper-left diagonal
  for (int i=row-1, j=col-1; i>=0 && j>=0; i--, j--)
    if (board[i][j] == 'Q') return false;
  // Check upper-right diagonal
  for (int i=row-1, j=col+1; i>=0 && j<n; i--, j++)
    if (board[i][j] == 'Q') return false;
  return true;
}

void solve(vector<string>& board, int row, int n,
           vector<vector<string>>& solutions) {
  if (row == n) {
    solutions.push_back(board);
    return;
  }
  for (int col = 0; col < n; col++) {
    if (isSafe(board, row, col, n)) {
      board[row][col] = 'Q';
      solve(board, row + 1, n, solutions);
      board[row][col] = '.';  // backtrack
    }
  }
}`,
      java: `boolean isSafe(char[][] board, int row, int col) {
  int n = board.length;
  for (int i = 0; i < row; i++)
    if (board[i][col] == 'Q') return false;
  for (int i=row-1, j=col-1; i>=0 && j>=0; i--, j--)
    if (board[i][j] == 'Q') return false;
  for (int i=row-1, j=col+1; i>=0 && j<n; i--, j++)
    if (board[i][j] == 'Q') return false;
  return true;
}

void solve(char[][] board, int row, List<List<String>> solutions) {
  if (row == board.length) {
    // add solution
    return;
  }
  for (int col = 0; col < board.length; col++) {
    if (isSafe(board, row, col)) {
      board[row][col] = 'Q';
      solve(board, row + 1, solutions);
      board[row][col] = '.';  // backtrack
    }
  }
}`,
      python: `def is_safe(board, row, col, n):
    # Check column
    for i in range(row):
        if board[i][col] == 'Q':
            return False
    # Check upper-left diagonal
    i, j = row - 1, col - 1
    while i >= 0 and j >= 0:
        if board[i][j] == 'Q': return False
        i -= 1; j -= 1
    # Check upper-right diagonal
    i, j = row - 1, col + 1
    while i >= 0 and j < n:
        if board[i][j] == 'Q': return False
        i -= 1; j += 1
    return True

def solve(board, row, n, solutions):
    if row == n:
        solutions.append([''.join(r) for r in board])
        return
    for col in range(n):
        if is_safe(board, row, col, n):
            board[row][col] = 'Q'
            solve(board, row + 1, n, solutions)
            board[row][col] = '.'  # backtrack`,
      javascript: `function isSafe(board, row, col, n) {
  for (let i = 0; i < row; i++)
    if (board[i][col] === 'Q') return false;
  for (let i=row-1, j=col-1; i>=0 && j>=0; i--, j--)
    if (board[i][j] === 'Q') return false;
  for (let i=row-1, j=col+1; i>=0 && j<n; i--, j++)
    if (board[i][j] === 'Q') return false;
  return true;
}

function solve(board, row, n, solutions) {
  if (row === n) { solutions.push(board.map(r => r.join(''))); return; }
  for (let col = 0; col < n; col++) {
    if (isSafe(board, row, col, n)) {
      board[row][col] = 'Q';
      solve(board, row + 1, n, solutions);
      board[row][col] = '.';  // backtrack
    }
  }
}`,
    },
  },

  maze: {
    name: 'Rat in a Maze',
    description: 'The Rat in a Maze problem: A rat starts at the top-left corner (0,0) of an N×N maze and must reach the bottom-right corner (N-1, N-1). Cells with value 1 are open paths and cells with value 0 are walls. The rat can move in four directions: down, right, up, and left. The backtracking algorithm marks the current cell as part of the solution path, tries all four directions recursively, and backtracks (unmarks the cell) if no direction leads to the destination. This demonstrates how backtracking explores all possible paths and eliminates dead ends.',
    timeComplexity: { best: 'O(1)', average: 'O(4^(n²))', worst: 'O(4^(n²))' },
    spaceComplexity: 'O(n²)',
    stable: true,
    pseudocode: `SolveMaze(maze, x, y, solution, n):
  // Base case: reached destination
  if x == n-1 and y == n-1:
    solution[x][y] = 1
    return true

  // Check if (x,y) is a valid open cell
  if isValid(maze, x, y, n):
    solution[x][y] = 1    // mark as part of path

    // Try all 4 directions
    if SolveMaze(maze, x+1, y, solution, n): return true  // down
    if SolveMaze(maze, x, y+1, solution, n): return true  // right
    if SolveMaze(maze, x-1, y, solution, n): return true  // up
    if SolveMaze(maze, x, y-1, solution, n): return true  // left

    solution[x][y] = 0    // backtrack (unmark)
    return false

  return false

isValid(maze, x, y, n):
  return 0 <= x < n and 0 <= y < n and maze[x][y] == 1`,
    code: {
      cpp: `bool isValid(int maze[][N], int x, int y) {
  return x >= 0 && x < N && y >= 0 && y < N && maze[x][y] == 1;
}

bool solveMaze(int maze[][N], int x, int y, int sol[][N]) {
  if (x == N-1 && y == N-1) {
    sol[x][y] = 1;
    return true;
  }
  if (isValid(maze, x, y)) {
    sol[x][y] = 1;
    int dx[] = {1, 0, -1, 0};
    int dy[] = {0, 1, 0, -1};
    for (int d = 0; d < 4; d++) {
      if (solveMaze(maze, x+dx[d], y+dy[d], sol))
        return true;
    }
    sol[x][y] = 0;  // backtrack
  }
  return false;
}`,
      java: `boolean isValid(int[][] maze, int x, int y) {
  int n = maze.length;
  return x>=0 && x<n && y>=0 && y<n && maze[x][y]==1;
}

boolean solveMaze(int[][] maze, int x, int y, int[][] sol) {
  int n = maze.length;
  if (x == n-1 && y == n-1) { sol[x][y] = 1; return true; }
  if (isValid(maze, x, y)) {
    sol[x][y] = 1;
    int[] dx = {1, 0, -1, 0};
    int[] dy = {0, 1, 0, -1};
    for (int d = 0; d < 4; d++) {
      if (solveMaze(maze, x+dx[d], y+dy[d], sol))
        return true;
    }
    sol[x][y] = 0;  // backtrack
  }
  return false;
}`,
      python: `def is_valid(maze, x, y, n):
    return 0 <= x < n and 0 <= y < n and maze[x][y] == 1

def solve_maze(maze, x, y, sol, n):
    if x == n-1 and y == n-1:
        sol[x][y] = 1
        return True
    if is_valid(maze, x, y, n):
        sol[x][y] = 1
        # Try all 4 directions
        for dx, dy in [(1,0), (0,1), (-1,0), (0,-1)]:
            if solve_maze(maze, x+dx, y+dy, sol, n):
                return True
        sol[x][y] = 0  # backtrack
    return False`,
      javascript: `function isValid(maze, x, y) {
  const n = maze.length;
  return x>=0 && x<n && y>=0 && y<n && maze[x][y]===1;
}

function solveMaze(maze, x, y, sol) {
  const n = maze.length;
  if (x===n-1 && y===n-1) { sol[x][y]=1; return true; }
  if (isValid(maze, x, y)) {
    sol[x][y] = 1;
    const dirs = [[1,0],[0,1],[-1,0],[0,-1]];
    for (const [dx,dy] of dirs) {
      if (solveMaze(maze, x+dx, y+dy, sol)) return true;
    }
    sol[x][y] = 0;  // backtrack
  }
  return false;
}`,
    },
  },
};

export const sudokuAlgorithm = {
  name: 'Sudoku Solver',
  description: 'Sudoku is a 9×9 grid puzzle where every row, every column, and every 3×3 sub-box must contain the digits 1 to 9 exactly once. The backtracking algorithm finds the next empty cell, tries placing digits 1–9 one by one, checks if the placement is valid (no conflict in row, column, or 3×3 box), and recursively tries to solve the rest. If a digit leads to a conflict later, it backtracks and tries the next digit. This continues until all cells are filled correctly. Sudoku solving demonstrates how backtracking can solve constraint satisfaction problems efficiently.',
  timeComplexity: { best: 'O(1)', average: 'O(9^m)', worst: 'O(9^81)' },
  spaceComplexity: 'O(81) = O(1)',
  stable: true,
  pseudocode: `SolveSudoku(board):
  // Find next empty cell
  for each cell (row, col) in board:
    if board[row][col] == 0:  // empty cell found
      for num = 1 to 9:
        if isValid(board, row, col, num):
          board[row][col] = num    // place number

          if SolveSudoku(board):   // recurse
            return true

          board[row][col] = 0      // backtrack

      return false  // no valid number found

  return true  // all cells filled = solved!

isValid(board, row, col, num):
  // Check row: num must not exist in same row
  // Check col: num must not exist in same column
  // Check box: num must not exist in same 3×3 box`,
  code: {
    cpp: `bool isValid(int board[9][9], int row, int col, int num) {
  // Check row
  for (int c = 0; c < 9; c++)
    if (board[row][c] == num) return false;
  // Check column
  for (int r = 0; r < 9; r++)
    if (board[r][col] == num) return false;
  // Check 3x3 box
  int boxRow = (row / 3) * 3;
  int boxCol = (col / 3) * 3;
  for (int r = boxRow; r < boxRow+3; r++)
    for (int c = boxCol; c < boxCol+3; c++)
      if (board[r][c] == num) return false;
  return true;
}

bool solveSudoku(int board[9][9]) {
  for (int row = 0; row < 9; row++) {
    for (int col = 0; col < 9; col++) {
      if (board[row][col] == 0) {  // empty cell
        for (int num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = 0;  // backtrack
          }
        }
        return false;  // no valid number
      }
    }
  }
  return true;  // solved!
}`,
    java: `boolean isValid(int[][] board, int row, int col, int num) {
  for (int c = 0; c < 9; c++)
    if (board[row][c] == num) return false;
  for (int r = 0; r < 9; r++)
    if (board[r][col] == num) return false;
  int br = (row/3)*3, bc = (col/3)*3;
  for (int r = br; r < br+3; r++)
    for (int c = bc; c < bc+3; c++)
      if (board[r][c] == num) return false;
  return true;
}

boolean solveSudoku(int[][] board) {
  for (int row = 0; row < 9; row++) {
    for (int col = 0; col < 9; col++) {
      if (board[row][col] == 0) {
        for (int num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = 0;  // backtrack
          }
        }
        return false;
      }
    }
  }
  return true;
}`,
    python: `def is_valid(board, row, col, num):
    # Check row
    if num in board[row]: return False
    # Check column
    if num in [board[r][col] for r in range(9)]: return False
    # Check 3x3 box
    br, bc = (row // 3) * 3, (col // 3) * 3
    for r in range(br, br + 3):
        for c in range(bc, bc + 3):
            if board[r][c] == num: return False
    return True

def solve_sudoku(board):
    for row in range(9):
        for col in range(9):
            if board[row][col] == 0:  # empty cell
                for num in range(1, 10):
                    if is_valid(board, row, col, num):
                        board[row][col] = num
                        if solve_sudoku(board): return True
                        board[row][col] = 0  # backtrack
                return False  # no valid number
    return True  # solved!`,
    javascript: `function isValid(board, row, col, num) {
  // Check row
  if (board[row].includes(num)) return false;
  // Check column
  for (let r = 0; r < 9; r++)
    if (board[r][col] === num) return false;
  // Check 3x3 box
  const br = Math.floor(row/3)*3, bc = Math.floor(col/3)*3;
  for (let r = br; r < br+3; r++)
    for (let c = bc; c < bc+3; c++)
      if (board[r][c] === num) return false;
  return true;
}

function solveSudoku(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = 0;  // backtrack
          }
        }
        return false;
      }
    }
  }
  return true;
}`,
  },
};
