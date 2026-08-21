export const dpAlgorithms = {
  fibonacci: {
    name: 'Fibonacci Sequence (Dynamic Programming)',
    description: 'The Fibonacci sequence is defined as F(0)=0, F(1)=1, and F(n) = F(n-1) + F(n-2) for n≥2. The naive recursive approach recalculates the same subproblems repeatedly, giving O(2^n) time. The Dynamic Programming approach stores previously computed values in a table (memoization/tabulation), so each value is computed only once. This reduces time complexity from O(2^n) to O(n) — a dramatic improvement. DP Fibonacci demonstrates the core principle: "solve each subproblem once and store the result."',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    pseudocode: `Fibonacci_DP(n):
  if n <= 1: return n

  // Create DP table
  dp[0] = 0
  dp[1] = 1

  // Fill table bottom-up
  for i = 2 to n:
    dp[i] = dp[i-1] + dp[i-2]

  return dp[n]

// Example: n=6
// dp = [0, 1, 1, 2, 3, 5, 8]
// F(6) = 8`,
    code: {
      cpp: `int fibonacci(int n) {
  if (n <= 1) return n;

  vector<int> dp(n + 1);
  dp[0] = 0;
  dp[1] = 1;

  for (int i = 2; i <= n; i++)
    dp[i] = dp[i-1] + dp[i-2];

  return dp[n];
}

// Space-optimized version O(1) space:
int fibOptimized(int n) {
  if (n <= 1) return n;
  int prev2 = 0, prev1 = 1;
  for (int i = 2; i <= n; i++) {
    int curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
      java: `int fibonacci(int n) {
  if (n <= 1) return n;

  int[] dp = new int[n + 1];
  dp[0] = 0;
  dp[1] = 1;

  for (int i = 2; i <= n; i++)
    dp[i] = dp[i-1] + dp[i-2];

  return dp[n];
}

// Space-optimized O(1):
int fibOptimized(int n) {
  if (n <= 1) return n;
  int prev2 = 0, prev1 = 1;
  for (int i = 2; i <= n; i++) {
    int curr = prev1 + prev2;
    prev2 = prev1; prev1 = curr;
  }
  return prev1;
}`,
      python: `def fibonacci(n):
    if n <= 1:
        return n

    dp = [0] * (n + 1)
    dp[0] = 0
    dp[1] = 1

    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]

    return dp[n]

# Space-optimized O(1):
def fib_optimized(n):
    if n <= 1: return n
    prev2, prev1 = 0, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1`,
      javascript: `function fibonacci(n) {
  if (n <= 1) return n;

  const dp = new Array(n + 1);
  dp[0] = 0;
  dp[1] = 1;

  for (let i = 2; i <= n; i++)
    dp[i] = dp[i-1] + dp[i-2];

  return dp[n];
}

// Space-optimized O(1):
function fibOptimized(n) {
  if (n <= 1) return n;
  let prev2 = 0, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    [prev2, prev1] = [prev1, prev1 + prev2];
  }
  return prev1;
}`,
    },
  },

  knapsack: {
    name: '0/1 Knapsack Problem',
    description: 'The 0/1 Knapsack Problem: Given n items each with a weight and value, and a knapsack with capacity W, find the maximum total value that can be put in the knapsack. Each item can either be included (1) or excluded (0) — it cannot be taken partially. DP builds a 2D table where dp[i][w] = maximum value achievable using the first i items with weight capacity w. The "0/1" means each item is used at most once. This problem has applications in resource allocation, budget planning, and cargo loading.',
    timeComplexity: { best: 'O(nW)', average: 'O(nW)', worst: 'O(nW)' },
    spaceComplexity: 'O(nW)',
    stable: true,
    pseudocode: `Knapsack_01(weights[], values[], n, W):
  // Create DP table of size (n+1) x (W+1)
  dp[0..n][0..W] = 0

  for i = 1 to n:
    for w = 0 to W:
      // Option 1: Don't include item i
      dp[i][w] = dp[i-1][w]

      // Option 2: Include item i (if it fits)
      if weights[i] <= w:
        include = values[i] + dp[i-1][w - weights[i]]
        dp[i][w] = max(dp[i][w], include)

  return dp[n][W]   // maximum value`,
    code: {
      cpp: `int knapsack(int W, int weights[], int values[], int n) {
  // dp[i][w] = max value with first i items, capacity w
  vector<vector<int>> dp(n+1, vector<int>(W+1, 0));

  for (int i = 1; i <= n; i++) {
    for (int w = 0; w <= W; w++) {
      // Don't take item i
      dp[i][w] = dp[i-1][w];

      // Take item i (if it fits)
      if (weights[i-1] <= w) {
        int take = values[i-1] + dp[i-1][w - weights[i-1]];
        dp[i][w] = max(dp[i][w], take);
      }
    }
  }
  return dp[n][W];
}`,
      java: `int knapsack(int W, int[] weights, int[] values, int n) {
  int[][] dp = new int[n+1][W+1];

  for (int i = 1; i <= n; i++) {
    for (int w = 0; w <= W; w++) {
      // Don't take item i
      dp[i][w] = dp[i-1][w];

      // Take item i (if it fits)
      if (weights[i-1] <= w) {
        int take = values[i-1] + dp[i-1][w - weights[i-1]];
        dp[i][w] = Math.max(dp[i][w], take);
      }
    }
  }
  return dp[n][W];
}`,
      python: `def knapsack(W, weights, values, n):
    # dp[i][w] = max value with first i items, capacity w
    dp = [[0] * (W + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(W + 1):
            # Don't take item i
            dp[i][w] = dp[i-1][w]

            # Take item i (if it fits)
            if weights[i-1] <= w:
                take = values[i-1] + dp[i-1][w - weights[i-1]]
                dp[i][w] = max(dp[i][w], take)

    return dp[n][W]`,
      javascript: `function knapsack(W, weights, values, n) {
  // dp[i][w] = max value with first i items, capacity w
  const dp = Array.from({length: n+1}, () => new Array(W+1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      // Don't take item i
      dp[i][w] = dp[i-1][w];

      // Take item i (if it fits)
      if (weights[i-1] <= w) {
        const take = values[i-1] + dp[i-1][w - weights[i-1]];
        dp[i][w] = Math.max(dp[i][w], take);
      }
    }
  }
  return dp[n][W];
}`,
    },
  },

  lcs: {
    name: 'Longest Common Subsequence (LCS)',
    description: 'The Longest Common Subsequence (LCS) problem finds the longest subsequence that is common to two given sequences. A subsequence is a sequence that appears in the same relative order but not necessarily contiguous. For example, LCS of "ABCBDAB" and "BDCAB" is "BCAB" with length 4. DP builds a 2D table where dp[i][j] = length of LCS of first i characters of s1 and first j characters of s2. LCS is used in diff tools (comparing files), DNA sequence analysis, and version control systems.',
    timeComplexity: { best: 'O(mn)', average: 'O(mn)', worst: 'O(mn)' },
    spaceComplexity: 'O(mn)',
    stable: true,
    pseudocode: `LCS(s1, s2):
  m = length(s1), n = length(s2)
  dp[0..m][0..n] = 0

  for i = 1 to m:
    for j = 1 to n:
      if s1[i] == s2[j]:
        dp[i][j] = dp[i-1][j-1] + 1   // characters match
      else:
        dp[i][j] = max(dp[i-1][j],     // skip s1[i]
                       dp[i][j-1])     // skip s2[j]

  return dp[m][n]   // length of LCS

// Example: s1="ABCB", s2="BCB"
// LCS = "BCB", length = 3`,
    code: {
      cpp: `int lcs(string s1, string s2) {
  int m = s1.size(), n = s2.size();
  // dp[i][j] = LCS length of s1[0..i-1] and s2[0..j-1]
  vector<vector<int>> dp(m+1, vector<int>(n+1, 0));

  for (int i = 1; i <= m; i++) {
    for (int j = 1; j <= n; j++) {
      if (s1[i-1] == s2[j-1])
        dp[i][j] = dp[i-1][j-1] + 1;  // match
      else
        dp[i][j] = max(dp[i-1][j], dp[i][j-1]);  // no match
    }
  }
  return dp[m][n];
}`,
      java: `int lcs(String s1, String s2) {
  int m = s1.length(), n = s2.length();
  int[][] dp = new int[m+1][n+1];

  for (int i = 1; i <= m; i++) {
    for (int j = 1; j <= n; j++) {
      if (s1.charAt(i-1) == s2.charAt(j-1))
        dp[i][j] = dp[i-1][j-1] + 1;  // match
      else
        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}`,
      python: `def lcs(s1, s2):
    m, n = len(s1), len(s2)
    # dp[i][j] = LCS of s1[:i] and s2[:j]
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1  # match
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])

    return dp[m][n]`,
      javascript: `function lcs(s1, s2) {
  const m = s1.length, n = s2.length;
  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i-1] === s2[j-1])
        dp[i][j] = dp[i-1][j-1] + 1;  // match
      else
        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}`,
    },
  },
};
