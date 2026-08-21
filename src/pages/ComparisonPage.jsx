import { useState, useRef, useCallback, useEffect } from 'react';
import { getBubbleSortSteps }    from '../algorithms/sorting/bubbleSort';
import { getSelectionSortSteps } from '../algorithms/sorting/selectionSort';
import { getInsertionSortSteps } from '../algorithms/sorting/insertionSort';
import { getMergeSortSteps }     from '../algorithms/sorting/mergeSort';
import { getQuickSortSteps }     from '../algorithms/sorting/quickSort';
import { getHeapSortSteps }      from '../algorithms/sorting/heapSort';

const ALGO_MAP = {
  bubble: getBubbleSortSteps, selection: getSelectionSortSteps,
  insertion: getInsertionSortSteps, merge: getMergeSortSteps,
  quick: getQuickSortSteps, heap: getHeapSortSteps,
};

const ALGOS = [
  { key: 'bubble',    label: 'Bubble Sort',    worst: 'O(n²)' },
  { key: 'selection', label: 'Selection Sort', worst: 'O(n²)' },
  { key: 'insertion', label: 'Insertion Sort', worst: 'O(n²)' },
  { key: 'merge',     label: 'Merge Sort',     worst: 'O(n log n)' },
  { key: 'quick',     label: 'Quick Sort',     worst: 'O(n²)' },
  { key: 'heap',      label: 'Heap Sort',      worst: 'O(n log n)' },
];

function getBarColor(idx, step) {
  if (!step) return '#6366f1';
  if (step.sorted?.includes(idx))    return '#22c55e';
  if (step.swapped?.includes(idx))   return '#ef4444';
  if (step.comparing?.includes(idx)) return '#fbbf24';
  if (step.pivot === idx)            return '#a855f7';
  if (step.merging?.includes(idx))   return '#f97316';
  return '#6366f1';
}

function getStepText(step) {
  if (!step) return null;
  const arr = step.array || [];
  if (step.sorted?.length === arr.length && !step.comparing?.length && !step.swapped?.length)
    return { text: `✅ Sorted → [ ${arr.join(' · ')} ]`, color: '#4ade80' };
  if (step.swapped?.length >= 2) {
    const [a, b] = step.swapped;
    return { text: `swap arr[${a}]=${arr[a]} ↔ arr[${b}]=${arr[b]}`, color: '#f87171' };
  }
  if (step.comparing?.length >= 2) {
    const [a, b] = step.comparing;
    const rel = arr[a] > arr[b] ? '>' : arr[a] < arr[b] ? '<' : '=';
    return { text: `compare arr[${a}]=${arr[a]} ${rel} arr[${b}]=${arr[b]}`, color: '#fde047' };
  }
  if (step.merging?.length)
    return { text: `merging → placing ${arr[step.merging[0]]} at [${step.merging[0]}]`, color: '#fb923c' };
  return null;
}

function MiniVisualizer({ algorithm, sharedArray, label, accentColor }) {
  const [steps,   setSteps]   = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [metrics, setMetrics] = useState({ comparisons: 0, swaps: 0, steps: 0 });
  const intervalRef = useRef(null);

  const currentStep  = steps[stepIdx];
  const displayArray = currentStep ? currentStep.array : sharedArray;
  const maxVal       = Math.max(...displayArray, 1);
  const showNumbers  = displayArray.length <= 30;
  const stepText     = getStepText(currentStep);
  const progressPct  = steps.length > 1 ? (stepIdx / (steps.length - 1)) * 100 : 0;

  useEffect(() => {
    setSteps([]); setStepIdx(0); setRunning(false);
    setMetrics({ comparisons: 0, swaps: 0, steps: 0 });
    clearInterval(intervalRef.current);
  }, [sharedArray, algorithm]);

  const start = () => {
    const fn = ALGO_MAP[algorithm];
    if (!fn) return;
    const s = fn([...sharedArray]);
    setMetrics({ comparisons: s.filter(st => st.comparing?.length > 0).length, swaps: s.filter(st => st.swapped?.length > 0).length, steps: s.length });
    setSteps(s); setStepIdx(0); setRunning(true);
    clearInterval(intervalRef.current);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      setStepIdx(idx);
      if (idx >= s.length - 1) { clearInterval(intervalRef.current); setRunning(false); }
    }, 60);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setSteps([]); setStepIdx(0); setRunning(false);
    setMetrics({ comparisons: 0, swaps: 0, steps: 0 });
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  return (
    <div style={{ background: '#111827', border: `1px solid ${accentColor}20`, borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: accentColor, margin: 0 }}>{label}</h3>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={start} disabled={running}
            style={{ padding: '6px 14px', borderRadius: 7, background: running ? 'rgba(255,255,255,0.05)' : accentColor === '#22d3ee' ? '#22d3ee' : '#818cf8', border: 'none', color: running ? '#475569' : '#0b0f19', fontSize: 12, fontWeight: 700, cursor: running ? 'not-allowed' : 'pointer', transition: 'all 0.15s' }}>
            {steps.length > 0 && !running ? '✓ Done' : '▶ Start'}
          </button>
          <button onClick={reset}
            style={{ padding: '6px 12px', borderRadius: 7, background: 'rgba(255,255,255,0.04)', border: '1px solid #1e293b', color: '#64748b', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            ↺
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
        {[['Comparisons', metrics.comparisons, '#fbbf24'], ['Swaps', metrics.swaps, '#f87171'], ['Steps', metrics.steps, '#60a5fa']].map(([k, v, c]) => (
          <div key={k} style={{ background: '#0b0f19', border: '1px solid #1e293b', borderRadius: 9, padding: '10px 4px', textAlign: 'center' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: c, margin: 0, lineHeight: 1 }}>{v}</p>
            <p style={{ fontSize: 10, color: '#475569', marginTop: 5 }}>{k}</p>
          </div>
        ))}
      </div>

      {/* Step text */}
      <div style={{ minHeight: 34, padding: '7px 12px', borderRadius: 8, background: '#0b0f19', border: '1px solid #1e293b', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 500, color: stepText ? stepText.color : '#334155', lineHeight: 1.5, wordBreak: 'break-word', transition: 'color 0.12s' }}>
        {stepText ? stepText.text : '// press ▶ Start'}
      </div>

      {/* Bars */}
      <div style={{ background: '#0b1020', borderRadius: 9, border: '1px solid #1e293b', padding: '10px 10px 0' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 130 }}>
          {displayArray.map((val, idx) => {
            const color = getBarColor(idx, currentStep);
            const hPct  = (val / maxVal) * 100;
            const isAct = currentStep?.comparing?.includes(idx) || currentStep?.swapped?.includes(idx);
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                {showNumbers && hPct > 20 && (
                  <span style={{ fontSize: displayArray.length <= 15 ? 9 : 7, fontWeight: 700, color: '#fff', marginBottom: 1, lineHeight: 1, opacity: 0.85, fontFamily: "'JetBrains Mono', monospace" }}>{val}</span>
                )}
                <div style={{ width: '100%', height: `${hPct}%`, minHeight: 3, backgroundColor: color, borderRadius: '2px 2px 0 0', transition: 'height 0.06s ease, background-color 0.06s ease', boxShadow: isAct ? `0 0 8px ${color}60` : 'none' }} />
              </div>
            );
          })}
        </div>
        {showNumbers && (
          <div style={{ display: 'flex', gap: 2, padding: '5px 0 8px', borderTop: '1px solid #1e293b' }}>
            {displayArray.map((val, idx) => {
              const color  = getBarColor(idx, currentStep);
              const isAct  = currentStep?.sorted?.includes(idx) || currentStep?.comparing?.includes(idx) || currentStep?.swapped?.includes(idx) || currentStep?.merging?.includes(idx) || currentStep?.pivot === idx;
              return (
                <div key={idx} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: displayArray.length <= 15 ? 10 : displayArray.length <= 25 ? 8 : 7, fontWeight: isAct ? 800 : 400, color: isAct ? color : '#1e293b', fontFamily: "'JetBrains Mono', monospace", lineHeight: 1, transition: 'color 0.06s' }}>{val}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Progress */}
      {steps.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 3, borderRadius: 2, background: '#1e293b' }}>
            <div style={{ height: '100%', borderRadius: 2, background: `linear-gradient(90deg, ${accentColor}, ${accentColor}80)`, width: `${progressPct}%`, transition: 'width 0.06s ease' }} />
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#334155' }}>{stepIdx}/{steps.length - 1}</span>
        </div>
      )}

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {[['#6366f1','unsorted'],['#fbbf24','comparing'],['#ef4444','swapping'],['#22c55e','sorted'],['#a855f7','pivot']].map(([c, l]) => (
          <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#475569' }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: c }} />{l}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ComparisonPage() {
  const [algo1, setAlgo1] = useState('bubble');
  const [algo2, setAlgo2] = useState('merge');
  const [size,  setSize]  = useState(20);
  const [sharedArray, setSharedArray] = useState(() =>
    Array.from({ length: 20 }, () => Math.floor(Math.random() * 85) + 10)
  );

  const generate = useCallback(() => {
    setSharedArray(Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 10));
  }, [size]);

  useEffect(() => { generate(); }, [size]);

  return (
    <div style={{ minHeight: '100vh', background: '#0b0f19', color: '#e2e8f0' }}>

      {/* Header */}
      <div style={{ borderBottom: '1px solid #1e293b', padding: '20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.18)', flexShrink: 0 }}>⚖️</div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>Algorithm Comparison</h1>
            <p style={{ color: '#475569', fontSize: 12, margin: '2px 0 0', fontFamily: "'JetBrains Mono', monospace" }}>run two algorithms on the same array · compare metrics side by side</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '20px 16px' }}>

        {/* Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', padding: '16px 20px', borderRadius: 12, background: '#111827', border: '1px solid #1e293b', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 13, color: '#22d3ee', fontWeight: 600 }}>Algorithm 1</span>
            <select value={algo1} onChange={e => setAlgo1(e.target.value)}
              style={{ padding: '7px 12px', borderRadius: 8, background: 'rgba(34,211,238,0.06)', border: '1px solid rgba(34,211,238,0.2)', color: '#22d3ee', fontSize: 13, fontWeight: 600, cursor: 'pointer', outline: 'none' }}>
              {ALGOS.map(a => <option key={a.key} value={a.key} style={{ background: '#111827', color: '#e2e8f0' }}>{a.label}</option>)}
            </select>
          </div>

          <div style={{ fontSize: 14, fontWeight: 800, color: '#1e293b', padding: '0 6px' }}>VS</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 13, color: '#818cf8', fontWeight: 600 }}>Algorithm 2</span>
            <select value={algo2} onChange={e => setAlgo2(e.target.value)}
              style={{ padding: '7px 12px', borderRadius: 8, background: 'rgba(129,140,248,0.06)', border: '1px solid rgba(129,140,248,0.2)', color: '#818cf8', fontSize: 13, fontWeight: 600, cursor: 'pointer', outline: 'none' }}>
              {ALGOS.map(a => <option key={a.key} value={a.key} style={{ background: '#111827', color: '#e2e8f0' }}>{a.label}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
            <span style={{ fontSize: 13, color: '#64748b' }}>
              Array Size: <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#94a3b8', fontWeight: 700 }}>{size}</span>
            </span>
            <input type="range" min="8" max="30" step="1" value={size} onChange={e => setSize(Number(e.target.value))} style={{ width: 100, accentColor: '#22d3ee' }} />
          </div>

          <button onClick={generate}
            style={{ padding: '8px 18px', borderRadius: 9, background: '#22d3ee', border: 'none', color: '#0b0f19', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#22d3ee'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            🎲 New Array
          </button>
        </div>

        {/* Side-by-side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="cmp-grid">
          <MiniVisualizer algorithm={algo1} sharedArray={sharedArray} label={ALGOS.find(a => a.key === algo1)?.label} accentColor="#22d3ee" />
          <MiniVisualizer algorithm={algo2} sharedArray={sharedArray} label={ALGOS.find(a => a.key === algo2)?.label} accentColor="#818cf8" />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .cmp-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
