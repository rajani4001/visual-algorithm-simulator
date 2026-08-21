import { useState, useRef, useEffect, useCallback } from 'react';
import { DEFAULT_NODES, DEFAULT_EDGES, getBFSSteps, getDFSSteps, getDijkstraSteps } from '../../algorithms/graph/graphSteps';

const ALGO_MAP = { bfs: getBFSSteps, dfs: getDFSSteps, dijkstra: getDijkstraSteps };

function getNodeColor(id, step) {
  if (!step) return '#6366f1';
  if (step.current === id) return '#f59e0b';
  if (step.relaxed === id) return '#f97316';
  if (step.visited?.has(id)) return '#22c55e';
  return '#6366f1';
}

function isEdgeActive(e, step) {
  if (!step?.edge) return false;
  return (step.edge[0] === e.from && step.edge[1] === e.to) ||
         (step.edge[0] === e.to && step.edge[1] === e.from);
}

export default function GraphVisualizer({ algorithm }) {
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(600);
  const [startNode, setStartNode] = useState(0);
  const intervalRef = useRef(null);

  const currentStep = steps[stepIdx];

  const start = () => {
    const fn = ALGO_MAP[algorithm];
    const s = fn(DEFAULT_NODES, DEFAULT_EDGES, startNode);
    setSteps(s); setStepIdx(0); setRunning(true);
    clearInterval(intervalRef.current);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      setStepIdx(idx);
      if (idx >= s.length - 1) { clearInterval(intervalRef.current); setRunning(false); }
    }, speed);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setSteps([]); setStepIdx(0); setRunning(false);
  };

  useEffect(() => { reset(); }, [algorithm]);
  useEffect(() => () => clearInterval(intervalRef.current), []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Controls ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', padding: '12px 14px', background: '#0b0f19', border: '1px solid #1e293b', borderRadius: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#64748b', fontSize: 13 }}>Start Node:</span>
          <select value={startNode} onChange={e => setStartNode(Number(e.target.value))}
            style={{ background: '#111827', border: '1px solid #1e293b', color: '#e2e8f0', borderRadius: 7, padding: '5px 10px', fontSize: 13, outline: 'none', cursor: 'pointer' }}>
            {DEFAULT_NODES.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
          </select>
        </div>
        <button onClick={start} disabled={running}
          style={{ padding: '6px 18px', borderRadius: 8, background: running ? 'rgba(255,255,255,0.05)' : '#22d3ee', border: 'none', color: running ? '#475569' : '#0b0f19', fontSize: 13, fontWeight: 700, cursor: running ? 'not-allowed' : 'pointer', transition: 'all 0.15s' }}>
          ▶ Start
        </button>
        <button onClick={reset}
          style={{ padding: '6px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          ↺ Reset
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#64748b', fontSize: 12 }}>Speed</span>
          <input type="range" min="100" max="1500" step="100" value={1600 - speed}
            onChange={e => setSpeed(1600 - Number(e.target.value))} style={{ width: 80, accentColor: '#22d3ee' }} />
        </div>
      </div>

      {/* SVG Graph */}
      <div style={{ background: '#0b1020', borderRadius: 12, border: '1px solid #1e293b', overflow: 'hidden' }}>
        <svg width="100%" viewBox="0 0 600 420" style={{ display: 'block' }}>
          {/* Edges */}
          {DEFAULT_EDGES.map((e, i) => {
            const from = DEFAULT_NODES[e.from];
            const to = DEFAULT_NODES[e.to];
            const active = isEdgeActive(e, currentStep);
            return (
              <g key={i}>
                <line x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                  stroke={active ? '#f59e0b' : '#374151'} strokeWidth={active ? 3 : 2} />
                <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 5}
                  fill="#9ca3af" fontSize="11" textAnchor="middle">{e.weight}</text>
              </g>
            );
          })}
          {/* Nodes */}
          {DEFAULT_NODES.map(node => (
            <g key={node.id}>
              <circle cx={node.x} cy={node.y} r={22}
                fill={getNodeColor(node.id, currentStep)}
                stroke={currentStep?.current === node.id ? '#fbbf24' : '#1f2937'}
                strokeWidth={currentStep?.current === node.id ? 3 : 2}
                style={{ transition: 'fill 0.3s ease' }}
              />
              <text x={node.x} y={node.y + 5} fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">{node.id}</text>
              {/* Dijkstra distance label */}
              {currentStep?.dist && currentStep.dist[node.id] !== Infinity && (
                <text x={node.x} y={node.y - 28} fill="#fbbf24" fontSize="11" textAnchor="middle">
                  {currentStep.dist[node.id]}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 12, color: '#64748b' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#6366f1', display: 'inline-block' }} />Unvisited</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />Current</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />Visited</span>
        {algorithm === 'dijkstra' && <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#f97316', display: 'inline-block' }} />Relaxed</span>}
      </div>

      {steps.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 4, borderRadius: 2, background: '#1e293b' }}>
            <div style={{ height: '100%', borderRadius: 2, background: '#22d3ee', width: `${steps.length > 1 ? (stepIdx / (steps.length - 1)) * 100 : 0}%`, transition: 'width 0.1s' }} />
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#334155' }}>Step {stepIdx} / {steps.length - 1}</span>
        </div>
      )}

      {/* ── Result Panel (shown when done) ── */}
      {currentStep?.done && (
        <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(34,197,94,0.25)', background: 'rgba(34,197,94,0.05)' }}>
          {/* Header */}
          <div style={{ padding: '10px 16px', borderBottom: '1px solid rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>✅</span>
            <span style={{ color: '#4ade80', fontWeight: 700, fontSize: 14 }}>
              {algorithm === 'bfs' ? 'BFS Complete — Traversal Order' :
               algorithm === 'dfs' ? 'DFS Complete — Traversal Order' :
               "Dijkstra's Complete — Shortest Distances from Node " + startNode}
            </span>
          </div>

          {/* BFS / DFS: show visited order */}
          {(algorithm === 'bfs' || algorithm === 'dfs') && (
            <div style={{ padding: '14px 16px' }}>
              <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>
                {algorithm === 'bfs'
                  ? 'Nodes visited level by level (shortest path order):'
                  : 'Nodes visited depth-first (going as deep as possible first):'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                {Array.from(currentStep.visited).map((nodeId, i) => (
                  <span key={nodeId} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: 'rgba(34,197,94,0.2)', border: '2px solid rgba(34,197,94,0.5)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#4ade80', fontWeight: 800, fontSize: 14,
                    }}>{nodeId}</span>
                    {i < currentStep.visited.size - 1 && (
                      <span style={{ color: '#374151', fontSize: 16, fontWeight: 700 }}>→</span>
                    )}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: 11, color: '#6b7280', marginTop: 10 }}>
                Total nodes visited: <span style={{ color: '#4ade80', fontWeight: 700 }}>{currentStep.visited.size}</span> out of {DEFAULT_NODES.length}
              </p>
            </div>
          )}

          {/* Dijkstra: show distance table */}
          {algorithm === 'dijkstra' && currentStep.dist && (
            <div style={{ padding: '14px 16px' }}>
              <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>
                Shortest distance from Node <strong style={{ color: '#fbbf24' }}>{startNode}</strong> to every other node:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 8 }}>
                {DEFAULT_NODES.map(node => {
                  const d = currentStep.dist[node.id];
                  const isSource = node.id === startNode;
                  return (
                    <div key={node.id} style={{
                      padding: '10px 12px', borderRadius: 10, textAlign: 'center',
                      background: isSource ? 'rgba(251,191,36,0.12)' : d === Infinity ? 'rgba(239,68,68,0.08)' : 'rgba(99,102,241,0.12)',
                      border: `1px solid ${isSource ? 'rgba(251,191,36,0.3)' : d === Infinity ? 'rgba(239,68,68,0.2)' : 'rgba(99,102,241,0.25)'}`,
                    }}>
                      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 4 }}>
                        {isSource ? 'Source' : `Node ${startNode} → ${node.id}`}
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: isSource ? '#fbbf24' : d === Infinity ? '#f87171' : '#a5b4fc' }}>
                        {isSource ? '0' : d === Infinity ? '∞' : d}
                      </div>
                      <div style={{ fontSize: 10, color: '#4b5563', marginTop: 2 }}>
                        Node {node.id}
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Shortest path summary */}
              <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <p style={{ fontSize: 11, color: '#6b7280', marginBottom: 6 }}>Nearest → Farthest node:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {[...DEFAULT_NODES]
                    .filter(n => n.id !== startNode)
                    .sort((a, b) => (currentStep.dist[a.id] ?? Infinity) - (currentStep.dist[b.id] ?? Infinity))
                    .map(node => (
                      <span key={node.id} style={{ fontSize: 12, padding: '3px 10px', borderRadius: 999, background: 'rgba(99,102,241,0.15)', color: '#818cf8', fontWeight: 600 }}>
                        Node {node.id}: {currentStep.dist[node.id] === Infinity ? '∞' : currentStep.dist[node.id]}
                      </span>
                    ))
                  }
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
