export const graphAlgorithms = {
  bfs: {
    name: 'Breadth-First Search (BFS)',
    description: 'Breadth-First Search explores a graph level by level, visiting all neighbors of a node before moving to the next level. It uses a Queue (FIFO) data structure. BFS guarantees finding the shortest path in an unweighted graph because it always explores nodes in order of their distance from the source. It is widely used for shortest path problems, web crawlers, social network analysis, and finding connected components.',
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    stable: true,
    pseudocode: `BFS(graph, start):
  queue = Queue()
  visited = Set()
  queue.enqueue(start)
  visited.add(start)

  while queue is not empty:
    node = queue.dequeue()
    process(node)

    for each neighbor of node:
      if neighbor not in visited:
        visited.add(neighbor)
        queue.enqueue(neighbor)`,
    code: {
      cpp: `void bfs(vector<vector<int>>& graph, int start) {
  int n = graph.size();
  vector<bool> visited(n, false);
  queue<int> q;
  visited[start] = true;
  q.push(start);
  while (!q.empty()) {
    int node = q.front(); q.pop();
    cout << node << " ";
    for (int neighbor : graph[node]) {
      if (!visited[neighbor]) {
        visited[neighbor] = true;
        q.push(neighbor);
      }
    }
  }
}`,
      java: `void bfs(List<List<Integer>> graph, int start) {
  boolean[] visited = new boolean[graph.size()];
  Queue<Integer> queue = new LinkedList<>();
  visited[start] = true;
  queue.add(start);
  while (!queue.isEmpty()) {
    int node = queue.poll();
    System.out.print(node + " ");
    for (int neighbor : graph.get(node)) {
      if (!visited[neighbor]) {
        visited[neighbor] = true;
        queue.add(neighbor);
      }
    }
  }
}`,
      python: `from collections import deque

def bfs(graph, start):
    visited = set([start])
    queue = deque([start])
    while queue:
        node = queue.popleft()
        print(node, end=' ')
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)`,
      javascript: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  while (queue.length > 0) {
    const node = queue.shift();
    console.log(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}`,
    },
  },
  dfs: {
    name: 'Depth-First Search (DFS)',
    description: 'Depth-First Search explores a graph by going as deep as possible along each branch before backtracking. It uses a Stack or recursion. DFS is useful for detecting cycles, finding connected components, topological sorting, solving maze problems, and generating permutations. Unlike BFS, DFS does not guarantee the shortest path but uses less memory for wide graphs.',
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    stable: true,
    pseudocode: `DFS(graph, node, visited):
  visited.add(node)
  process(node)

  for each neighbor of node:
    if neighbor not in visited:
      DFS(graph, neighbor, visited)

// Initial call:
// visited = empty set
// DFS(graph, startNode, visited)`,
    code: {
      cpp: `void dfs(vector<vector<int>>& graph, int node, vector<bool>& visited) {
  visited[node] = true;
  cout << node << " ";
  for (int neighbor : graph[node]) {
    if (!visited[neighbor])
      dfs(graph, neighbor, visited);
  }
}
// Usage:
// vector<bool> visited(n, false);
// dfs(graph, 0, visited);`,
      java: `void dfs(List<List<Integer>> graph, int node, boolean[] visited) {
  visited[node] = true;
  System.out.print(node + " ");
  for (int neighbor : graph.get(node)) {
    if (!visited[neighbor])
      dfs(graph, neighbor, visited);
  }
}
// Usage:
// boolean[] visited = new boolean[n];
// dfs(graph, 0, visited);`,
      python: `def dfs(graph, node, visited=None):
    if visited is None:
        visited = set()
    visited.add(node)
    print(node, end=' ')
    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)

# Usage: dfs(graph, start_node)`,
      javascript: `function dfs(graph, node, visited = new Set()) {
  visited.add(node);
  console.log(node);
  for (const neighbor of graph[node]) {
    if (!visited.has(neighbor))
      dfs(graph, neighbor, visited);
  }
}
// Usage: dfs(graph, startNode)`,
    },
  },
  dijkstra: {
    name: "Dijkstra's Algorithm",
    description: "Dijkstra's Algorithm finds the shortest path from a single source node to all other nodes in a weighted graph with non-negative edge weights. It uses a Priority Queue (Min-Heap) to always process the node with the smallest known distance first. Starting with distance 0 for the source and infinity for all others, it relaxes edges by checking if a shorter path exists through the current node. It is widely used in GPS navigation, network routing, and maps. It does NOT work with negative edge weights.",
    timeComplexity: { best: 'O(V²)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)' },
    spaceComplexity: 'O(V)',
    stable: true,
    pseudocode: `Dijkstra(graph, source):
  dist[source] = 0
  dist[all others] = ∞
  priority_queue = [(0, source)]

  while priority_queue not empty:
    (d, u) = extract_min(priority_queue)
    if d > dist[u]: continue  // skip outdated

    for each edge (u → v) with weight w:
      if dist[u] + w < dist[v]:
        dist[v] = dist[u] + w
        priority_queue.insert((dist[v], v))

  return dist[]`,
    code: {
      cpp: `vector<int> dijkstra(vector<vector<pair<int,int>>>& graph, int src) {
  int n = graph.size();
  vector<int> dist(n, INT_MAX);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  dist[src] = 0;
  pq.push({0, src});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : graph[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push({dist[v], v});
      }
    }
  }
  return dist;
}`,
      java: `int[] dijkstra(List<int[]>[] graph, int src) {
  int n = graph.length;
  int[] dist = new int[n];
  Arrays.fill(dist, Integer.MAX_VALUE);
  dist[src] = 0;
  PriorityQueue<int[]> pq = new PriorityQueue<>(
    Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{0, src});
  while (!pq.isEmpty()) {
    int[] curr = pq.poll();
    int d = curr[0], u = curr[1];
    if (d > dist[u]) continue;
    for (int[] edge : graph[u]) {
      int v = edge[0], w = edge[1];
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.add(new int[]{dist[v], v});
      }
    }
  }
  return dist;
}`,
      python: `import heapq

def dijkstra(graph, src):
    dist = {node: float('inf') for node in graph}
    dist[src] = 0
    pq = [(0, src)]  # (distance, node)
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # outdated entry
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      javascript: `function dijkstra(graph, src) {
  const dist = {};
  for (const node in graph) dist[node] = Infinity;
  dist[src] = 0;
  const pq = [[0, src]]; // [distance, node]
  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push([dist[v], v]);
      }
    }
  }
  return dist;
}`,
    },
  },
};
