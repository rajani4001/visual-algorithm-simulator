import { useState, useRef, useEffect } from 'react';
import { DEFAULT_TREE, TREE_NODES, TREE_EDGES, getInorderSteps, getPreorderSteps, getPostorderSteps } from '../../algorithms/tree/treeSteps';

const ALGO_MAP = { inorder: getInorderSteps, preorder: getPreorderSteps, postorder: getPostorderSteps };

export default function TreeVisualizer({ algorithm }) {
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(700);
  const intervalRef = useRef(null);

  const currentStep = steps[stepIdx];
  const visited = currentStep?.visited || [];
  const current = currentStep?.current;

  const start = () => {
    const fn = ALGO_MAP[algorithm];
    const s = fn(DEFAULT_TREE);
    setSteps(s); setStepIdx(0); setRunning(true);
    clearInterval(intervalRef.current);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      setStepIdx(idx);
      if (idx >= s.length - 1) { clearInterval(intervalRef.current); setRunning(false); }
    }, speed);
  };

  const reset = () => { clearInterval(intervalRef.current); setSteps([]); setStepIdx(0); setRunning(false); };
  useEffect(() => { reset(); }, [algorithm]);
  useEffect(() => () => clearInterval(intervalRef.current), []);

  function getNodeColor(val) {
    if (val === current) return '#f59e0b';
    if (visited.includes(val)) return '#22c55e';
    return '#6366f1';
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Controls ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', padding: '12px 14px', background: '#0b0f19', border: '1px solid #1e293b', borderRadius: 10 }}>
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

      <div style={{ background: '#0b1020', borderRadius: 12, border: '1px solid #1e293b', overflow: 'hidden' }}>
        <svg width="100%" viewBox="0 0 600 340" style={{ display: 'block' }}>
          {TREE_EDGES.map(([from, to], i) => (
            <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="#374151" strokeWidth="2" />
          ))}
          {TREE_NODES.map(node => (
            <g key={node.val}>
              <circle cx={node.x} cy={node.y} r={22}
                fill={getNodeColor(node.val)}
                stroke={node.val === current ? '#fbbf24' : '#1f2937'}
                strokeWidth={node.val === current ? 3 : 2}
                style={{ transition: 'fill 0.3s ease' }}
              />
              <text x={node.x} y={node.y + 5} fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">{node.val}</text>
            </g>
          ))}
        </svg>
      </div>

      {/* Traversal order — live during animation */}
      {visited.length > 0 && !currentStep?.done && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ color: '#6b7280', fontSize: 13 }}>Order so far:</span>
          {visited.map((v, i) => (
            <span key={i} style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(34,197,94,0.15)', color: '#4ade80', fontSize: 13, fontFamily: 'monospace', fontWeight: 600 }}>{v}</span>
          ))}
          {current && (
            <span style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(250,204,21,0.15)', color: '#fde047', fontSize: 13, fontFamily: 'monospace', fontWeight: 700 }}>{current}</span>
          )}
        </div>
      )}

      {/* ── Result Panel (shown when done) ── */}
      {currentStep?.done && (
        <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(34,197,94,0.25)', background: 'rgba(34,197,94,0.05)' }}>
          {/* Header */}
          <div style={{ padding: '10px 16px', borderBottom: '1px solid rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>✅</span>
            <span style={{ color: '#4ade80', fontWeight: 700, fontSize: 14 }}>
              {algorithm === 'inorder'   ? 'Inorder Traversal Complete (Left → Root → Right)' :
               algorithm === 'preorder'  ? 'Preorder Traversal Complete (Root → Left → Right)' :
                                           'Postorder Traversal Complete (Left → Right → Root)'}
            </span>
          </div>

          <div style={{ padding: '16px' }}>
            {/* Tree diagram reference */}
            <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>
              Tree used for traversal:
            </p>
            <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', fontFamily: 'monospace', fontSize: 12, color: '#9ca3af', marginBottom: 14, lineHeight: 1.8 }}>
              <pre style={{ margin: 0 }}>{`        1
       / \\
      2   3
     / \\ / \\
    4  5 6  7`}</pre>
            </div>

            {/* Final traversal order */}
            <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>
              {algorithm === 'inorder'
                ? 'Result — visits nodes in sorted order (Left subtree → Root → Right subtree):'
                : algorithm === 'preorder'
                ? 'Result — Root visited first, then left, then right subtree:'
                : 'Result — Root visited last, left and right subtrees first:'}
            </p>

            {/* Node sequence with arrows */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 14 }}>
              {currentStep.visited.map((v, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: 'rgba(34,197,94,0.2)', border: '2px solid rgba(34,197,94,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#4ade80', fontWeight: 800, fontSize: 16,
                  }}>{v}</span>
                  {i < currentStep.visited.length - 1 && (
                    <span style={{ color: '#374151', fontSize: 18, fontWeight: 700 }}>→</span>
                  )}
                </span>
              ))}
            </div>

            {/* Written form */}
            <div style={{ padding: '8px 14px', borderRadius: 8, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
              <span style={{ fontSize: 12, color: '#818cf8', fontWeight: 600 }}>
                {algorithm === 'inorder'   ? 'Inorder'   :
                 algorithm === 'preorder'  ? 'Preorder'  : 'Postorder'} output:
              </span>
              <span style={{ fontSize: 14, color: '#a5b4fc', fontFamily: 'monospace', fontWeight: 700, marginLeft: 10 }}>
                {currentStep.visited.join(' → ')}
              </span>
            </div>

            {/* Explanation of why this order */}
            <p style={{ fontSize: 11, color: '#6b7280', marginTop: 10, lineHeight: 1.6 }}>
              {algorithm === 'inorder'
                ? '💡 For a Binary Search Tree, Inorder traversal always gives nodes in ascending sorted order.'
                : algorithm === 'preorder'
                ? '💡 Preorder is used to copy/serialize a tree — the root is always processed before its children.'
                : '💡 Postorder is used to delete a tree — children are always processed before the parent node.'}
            </p>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 12, color: '#64748b' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#6366f1', display: 'inline-block' }} />Unvisited</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />Current</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />Visited</span>
      </div>
    </div>
  );
}
