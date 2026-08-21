// Default graph nodes and edges for visualization
export const DEFAULT_NODES = [
  { id: 0, x: 300, y: 80 },
  { id: 1, x: 150, y: 200 },
  { id: 2, x: 450, y: 200 },
  { id: 3, x: 80, y: 320 },
  { id: 4, x: 220, y: 320 },
  { id: 5, x: 380, y: 320 },
  { id: 6, x: 520, y: 320 },
];

export const DEFAULT_EDGES = [
  { from: 0, to: 1, weight: 4 },
  { from: 0, to: 2, weight: 2 },
  { from: 1, to: 3, weight: 5 },
  { from: 1, to: 4, weight: 1 },
  { from: 2, to: 5, weight: 3 },
  { from: 2, to: 6, weight: 7 },
  { from: 4, to: 5, weight: 2 },
  { from: 3, to: 4, weight: 3 },
];

function buildAdj(edges, n) {
  const adj = Array.from({ length: n }, () => []);
  edges.forEach(e => { adj[e.from].push(e.to); adj[e.to].push(e.from); });
  return adj;
}

export function getBFSSteps(nodes, edges, start = 0) {
  const steps = [];
  const adj = buildAdj(edges, nodes.length);
  const visited = new Set([start]);
  const queue = [start];
  steps.push({ visited: new Set(visited), current: start, queue: [...queue] });

  while (queue.length > 0) {
    const node = queue.shift();
    for (const nb of adj[node]) {
      if (!visited.has(nb)) {
        visited.add(nb);
        queue.push(nb);
        steps.push({ visited: new Set(visited), current: nb, queue: [...queue], edge: [node, nb] });
      }
    }
  }
  steps.push({ visited: new Set(visited), current: null, done: true });
  return steps;
}

export function getDFSSteps(nodes, edges, start = 0) {
  const steps = [];
  const adj = buildAdj(edges, nodes.length);
  const visited = new Set();

  function dfs(node) {
    visited.add(node);
    steps.push({ visited: new Set(visited), current: node });
    for (const nb of adj[node]) {
      if (!visited.has(nb)) {
        steps.push({ visited: new Set(visited), current: node, edge: [node, nb] });
        dfs(nb);
      }
    }
  }

  dfs(start);
  steps.push({ visited: new Set(visited), current: null, done: true });
  return steps;
}

export function getDijkstraSteps(nodes, edges, start = 0) {
  const steps = [];
  const n = nodes.length;
  const dist = Array(n).fill(Infinity);
  dist[start] = 0;
  const visited = new Set();
  const prev = Array(n).fill(null);

  steps.push({ dist: [...dist], visited: new Set(visited), current: start });

  for (let i = 0; i < n; i++) {
    let u = -1;
    for (let v = 0; v < n; v++) {
      if (!visited.has(v) && (u === -1 || dist[v] < dist[u])) u = v;
    }
    if (dist[u] === Infinity) break;
    visited.add(u);

    for (const e of edges) {
      let v = -1;
      if (e.from === u) v = e.to;
      else if (e.to === u) v = e.from;
      if (v !== -1 && dist[u] + e.weight < dist[v]) {
        dist[v] = dist[u] + e.weight;
        prev[v] = u;
        steps.push({ dist: [...dist], visited: new Set(visited), current: u, relaxed: v, edge: [u, v] });
      }
    }
    steps.push({ dist: [...dist], visited: new Set(visited), current: u });
  }

  steps.push({ dist: [...dist], visited: new Set(visited), current: null, done: true, prev: [...prev] });
  return steps;
}
