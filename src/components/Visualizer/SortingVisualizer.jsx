import { useEffect, useRef, useState, useCallback } from 'react';
import { getBubbleSortSteps } from '../../algorithms/sorting/bubbleSort';
import { getSelectionSortSteps } from '../../algorithms/sorting/selectionSort';
import { getInsertionSortSteps } from '../../algorithms/sorting/insertionSort';
import { getMergeSortSteps } from '../../algorithms/sorting/mergeSort';
import { getQuickSortSteps } from '../../algorithms/sorting/quickSort';
import { getHeapSortSteps } from '../../algorithms/sorting/heapSort';

const ALGO_MAP = {
  bubble: getBubbleSortSteps,
  selection: getSelectionSortSteps,
  insertion: getInsertionSortSteps,
  merge: getMergeSortSteps,
  quick: getQuickSortSteps,
  heap: getHeapSortSteps,
};

function getBarColorHex(idx, step) {
  if (!step) return '#6366f1';
  if (step.sorted?.includes(idx)) return '#22c55e';
  if (step.swapped?.includes(idx)) return '#ef4444';
  if (step.comparing?.includes(idx)) return '#facc15';
  if (step.pivot === idx) return '#a855f7';
  if (step.merging?.includes(idx)) return '#f97316';
  return '#6366f1';
}

function getStepExplanation(step, order = 'asc') {
  if (!step) return null;

  const arr = step.array || [];
  const arrow = order === 'asc' ? '<' : '>';

  // Fully sorted
  if (step.sorted?.length > 0 && !step.comparing?.length && !step.swapped?.length && !step.merging?.length) {
    if (step.sorted.length === arr.length) {
      return {
        text: `✅ Array is fully sorted! → [ ${arr.join(`  ${arrow}  `)} ]`,
        bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)', color: '#4ade80',
      };
    }
  }

  // Swap
  if (step.swapped?.length >= 2) {
    const [a, b] = step.swapped;
    return {
      text: `🔄 Swapping  arr[${a}] = ${arr[a]}  ↔  arr[${b}] = ${arr[b]}`,
      bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', color: '#f87171',
    };
  }

  // Comparing with pivot
  if (step.comparing?.length && step.pivot !== undefined) {
    const [a] = step.comparing;
    return {
      text: `🔍 Comparing arr[${a}] = ${arr[a]}  vs  pivot arr[${step.pivot}] = ${arr[step.pivot]}`,
      bg: 'rgba(168,85,247,0.1)', border: 'rgba(168,85,247,0.3)', color: '#c084fc',
    };
  }

  // Comparing two elements
  if (step.comparing?.length >= 2) {
    const [a, b] = step.comparing;
    const rel = arr[a] > arr[b] ? '>' : arr[a] < arr[b] ? '<' : '=';
    const willSwap = order === 'asc' ? arr[a] > arr[b] : arr[a] < arr[b];
    const action = willSwap ? ' → will swap' : ' → no swap needed';
    return {
      text: `🔍 Comparing  arr[${a}] = ${arr[a]}  ${rel}  arr[${b}] = ${arr[b]}${action}`,
      bg: 'rgba(250,204,21,0.08)', border: 'rgba(250,204,21,0.3)', color: '#fde047',
    };
  }

  // Single element examining
  if (step.comparing?.length === 1) {
    const [a] = step.comparing;
    return {
      text: `🔍 Examining  arr[${a}] = ${arr[a]}`,
      bg: 'rgba(250,204,21,0.08)', border: 'rgba(250,204,21,0.3)', color: '#fde047',
    };
  }

  // Merging
  if (step.merging?.length) {
    const idx = step.merging[0];
    return {
      text: `🔀 Merging: placing  ${arr[idx]}  at index ${idx}`,
      bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.3)', color: '#fb923c',
    };
  }

  return null;
}

export default function SortingVisualizer({ algorithm }) {
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(100);
  const [size, setSize] = useState(20);
  const [stepMode, setStepMode] = useState(false);
  const [order, setOrder] = useState('asc'); // 'asc' | 'desc'
  const [customInput, setCustomInput] = useState('');
  const [customError, setCustomError] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [metrics, setMetrics] = useState({ comparisons: 0, swaps: 0, steps: 0 });
  const intervalRef = useRef(null);

  const generateArray = useCallback(() => {
    const arr = Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 10);
    setArray(arr);
    setSteps([]); setStepIdx(0); setRunning(false);
    setMetrics({ comparisons: 0, swaps: 0, steps: 0 });
    clearInterval(intervalRef.current);
  }, [size]);

  useEffect(() => { generateArray(); }, [generateArray]);
  useEffect(() => { generateArray(); }, [algorithm]);

  const applyCustomInput = () => {
    const nums = customInput.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0 && n <= 100);
    if (nums.length < 2) { setCustomError('Enter at least 2 numbers (1–100), comma separated'); return; }
    if (nums.length > 40) { setCustomError('Max 40 elements for number display'); return; }
    setCustomError('');
    setArray(nums);
    setSteps([]); setStepIdx(0); setRunning(false);
    setMetrics({ comparisons: 0, swaps: 0, steps: 0 });
    setShowCustom(false);
    clearInterval(intervalRef.current);
  };

  const currentStep = steps[stepIdx];
  const displayArray = currentStep ? currentStep.array : array;

  const buildSteps = () => {
    const fn = ALGO_MAP[algorithm];
    if (!fn) return null;
    const s = fn([...array], order);
    const comparisons = s.filter(st => st.comparing?.length > 0).length;
    const swaps = s.filter(st => st.swapped?.length > 0).length;
    setMetrics({ comparisons, swaps, steps: s.length });
    return s;
  };

  const start = () => {
    if (steps.length === 0) {
      const s = buildSteps();
      if (!s) return;
      setSteps(s); setStepIdx(0);
      if (!stepMode) { setRunning(true); runAnimation(s, 0); }
    } else if (!stepMode) {
      setRunning(true); runAnimation(steps, stepIdx);
    }
  };

  const runAnimation = (s, startIdx) => {
    clearInterval(intervalRef.current);
    let idx = startIdx;
    intervalRef.current = setInterval(() => {
      idx++;
      setStepIdx(idx);
      if (idx >= s.length - 1) { clearInterval(intervalRef.current); setRunning(false); }
    }, speed);
  };

  const pause = () => { clearInterval(intervalRef.current); setRunning(false); };
  const resume = () => { setRunning(true); runAnimation(steps, stepIdx); };
  const reset = () => { generateArray(); };

  const stepForward = () => {
    if (steps.length === 0) {
      const s = buildSteps(); if (!s) return;
      setSteps(s); setStepIdx(1);
    } else if (stepIdx < steps.length - 1) {
      setStepIdx(i => i + 1);
    }
  };

  const stepBackward = () => { if (stepIdx > 0) setStepIdx(i => i - 1); };

  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); running ? pause() : (steps.length > 0 ? resume() : start()); }
      if (e.code === 'ArrowRight' && stepMode) stepForward();
      if (e.code === 'ArrowLeft' && stepMode) stepBackward();
      if (e.code === 'KeyR') reset();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [running, steps, stepIdx, stepMode, speed]);

  useEffect(() => {
    if (running && steps.length > 0) { clearInterval(intervalRef.current); runAnimation(steps, stepIdx); }
  }, [speed]);

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const maxVal = Math.max(...displayArray, 1);
  const progressPct = steps.length > 0 ? (stepIdx / (steps.length - 1)) * 100 : 0;
  const showNumbers = displayArray.length <= 30;
  const explanation = getStepExplanation(currentStep, order);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* ── Controls row 1 ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <button onClick={generateArray}
          style={{ padding: '6px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid #1e293b', color: '#94a3b8', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#e2e8f0'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#94a3b8'; }}>
          🎲 Generate New
        </button>

        {/* Ascending / Descending toggle */}
        <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid #1e293b' }}>
          {[
            { val: 'asc',  label: '↑ Ascending' },
            { val: 'desc', label: '↓ Descending' },
          ].map((o, i) => (
            <button key={o.val}
              onClick={() => { setOrder(o.val); reset(); }}
              style={{
                padding: '6px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                background: order === o.val ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.03)',
                color:      order === o.val ? '#22d3ee' : '#94a3b8',
                border: 'none',
                borderRight: i === 0 ? '1px solid #1e293b' : 'none',
                transition: 'background 0.15s, color 0.15s',
              }}>
              {o.label}
            </button>
          ))}
        </div>

        <button onClick={() => setShowCustom(s => !s)}
          style={{ padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s', background: showCustom ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.06)', border: showCustom ? '1px solid rgba(34,211,238,0.3)' : '1px solid #1e293b', color: showCustom ? '#22d3ee' : '#94a3b8' }}>
          ✏️ Custom Input
        </button>
        <button onClick={() => { setStepMode(s => !s); reset(); }}
          style={{ padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.15s', background: stepMode ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.06)', border: stepMode ? '1px solid rgba(99,102,241,0.3)' : '1px solid #1e293b', color: stepMode ? '#818cf8' : '#94a3b8' }}>
          {stepMode ? '🔢 Step Mode ON' : '🔢 Step Mode'}
        </button>
      </div>

      {/* ── Custom input panel ── */}
      {showCustom && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, background: '#0b0f19', border: '1px solid #1e293b', borderRadius: 10, padding: '14px 16px' }}>
          <p style={{ color: '#64748b', fontSize: 12 }}>Enter comma-separated numbers (1–100, max 40 elements)</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <input type="text" value={customInput} onChange={e => setCustomInput(e.target.value)}
              placeholder="e.g. 64, 34, 25, 12, 22, 11, 90"
              style={{ flex: 1, padding: '7px 12px', background: '#111827', border: '1px solid #1e293b', color: '#e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', fontFamily: "'JetBrains Mono', monospace" }}
              onFocus={e => e.currentTarget.style.borderColor = 'rgba(34,211,238,0.4)'}
              onBlur={e => e.currentTarget.style.borderColor = '#1e293b'}
            />
            <button onClick={applyCustomInput}
              style={{ padding: '7px 16px', background: '#22d3ee', border: 'none', color: '#0b0f19', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Apply
            </button>
          </div>
          {customError && <p style={{ color: '#f87171', fontSize: 12 }}>{customError}</p>}
        </div>
      )}

      {/* ── Controls row 2 ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        {stepMode ? (
          <>
            <button onClick={stepBackward} disabled={stepIdx === 0}
              style={{ padding: '6px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid #1e293b', color: '#94a3b8', fontSize: 13, fontWeight: 600, cursor: stepIdx === 0 ? 'not-allowed' : 'pointer', opacity: stepIdx === 0 ? 0.4 : 1 }}>
              ← Prev
            </button>
            <button onClick={stepForward} disabled={steps.length > 0 && stepIdx >= steps.length - 1}
              style={{ padding: '6px 16px', borderRadius: 8, background: '#22d3ee', border: 'none', color: '#0b0f19', fontSize: 13, fontWeight: 700, cursor: (steps.length > 0 && stepIdx >= steps.length - 1) ? 'not-allowed' : 'pointer', opacity: (steps.length > 0 && stepIdx >= steps.length - 1) ? 0.4 : 1 }}>
              Next →
            </button>
          </>
        ) : !running ? (
          steps.length === 0
            ? <button onClick={start} style={{ padding: '6px 18px', borderRadius: 8, background: '#22d3ee', border: 'none', color: '#0b0f19', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>▶ Start</button>
            : <button onClick={resume} style={{ padding: '6px 18px', borderRadius: 8, background: '#22c55e', border: 'none', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>▶ Resume</button>
        ) : (
          <button onClick={pause} style={{ padding: '6px 18px', borderRadius: 8, background: '#f59e0b', border: 'none', color: '#0b0f19', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>⏸ Pause</button>
        )}
        <button onClick={reset} style={{ padding: '6px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>↺ Reset</button>

        {!stepMode && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 4 }}>
            <span style={{ color: '#475569', fontSize: 12 }}>Speed</span>
            <input type="range" min="10" max="500" step="10" value={510 - speed}
              onChange={e => setSpeed(510 - Number(e.target.value))} style={{ width: 80, accentColor: '#22d3ee' }} />
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#475569', fontSize: 12 }}>Size: {size}</span>
          <input type="range" min="5" max="40" step="1" value={size}
            onChange={e => setSize(Number(e.target.value))} style={{ width: 80, accentColor: '#22d3ee' }} disabled={running} />
        </div>
      </div>

      {/* ── Metrics ── */}
      {metrics.steps > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          {[
            ['Comparisons', metrics.comparisons, '#fbbf24'],
            ['Swaps', metrics.swaps, '#f87171'],
            ['Total Steps', metrics.steps, '#60a5fa'],
          ].map(([k, v, color]) => (
            <div key={k} style={{ background: '#0b0f19', border: '1px solid #1e293b', borderRadius: 10, padding: '12px 8px', textAlign: 'center' }}>
              <p style={{ fontSize: 22, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color, margin: 0, lineHeight: 1 }}>{v}</p>
              <p style={{ color: '#475569', fontSize: 11, marginTop: 6 }}>{k}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Step explanation ── */}
      <div style={{
        minHeight: 44,
        padding: '10px 16px',
        borderRadius: 10,
        border: `1px solid ${explanation ? explanation.border : 'rgba(255,255,255,0.08)'}`,
        background: explanation ? explanation.bg : 'rgba(255,255,255,0.02)',
        color: explanation ? explanation.color : '#4b5563',
        fontSize: 13,
        fontWeight: 600,
        fontFamily: 'monospace',
        transition: 'all 0.2s ease',
        wordBreak: 'break-word',
        lineHeight: 1.5,
      }}>
        {explanation ? explanation.text : 'Press ▶ Start to begin the visualization'}
      </div>

      {/* ── Color legend ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 12, color: '#64748b' }}>
        {[
          ['#6366f1', 'Unsorted'],
          ['#fbbf24', 'Comparing'],
          ['#ef4444', 'Swapping'],
          ['#22c55e', 'Sorted'],
          ['#a855f7', 'Pivot'],
          ['#f97316', 'Merging'],
        ].map(([color, label]) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, display: 'inline-block', backgroundColor: color }} />
            {label}
          </span>
        ))}
        <span style={{ color: '#334155', marginLeft: 'auto', fontSize: 11, display: 'none' }} className="sm:inline">
          Space=Play/Pause · R=Reset{stepMode ? ' · ←→=Step' : ''}
        </span>
      </div>

      {/* ── Bars + Numbers ── */}
      <div style={{ background: '#0a0f1e', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', overflow: 'visible' }}>

        {/* Bar chart area */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, padding: '12px 12px 0', height: 200 }}>
          {displayArray.map((val, idx) => {
            const barColor = getBarColorHex(idx, currentStep);
            const heightPct = (val / maxVal) * 100;
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                {/* Value label on top of bar (only when bar is tall enough) */}
                {showNumbers && heightPct > 15 && (
                  <span style={{
                    fontSize: displayArray.length <= 10 ? 11 : 9,
                    fontWeight: 700,
                    color: '#fff',
                    marginBottom: 2,
                    lineHeight: 1,
                    opacity: 0.9,
                  }}>
                    {val}
                  </span>
                )}
                <div style={{
                  width: '100%',
                  height: `${heightPct}%`,
                  minHeight: 4,
                  backgroundColor: barColor,
                  borderRadius: '3px 3px 0 0',
                  transition: 'height 0.08s ease, background-color 0.08s ease',
                }} />
              </div>
            );
          })}
        </div>

        {/* Numbers row below bars — always visible */}
        {showNumbers && (
          <div style={{
            display: 'flex',
            gap: 2,
            padding: '6px 12px 10px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            marginTop: 0,
          }}>
            {displayArray.map((val, idx) => {
              const barColor = getBarColorHex(idx, currentStep);
              const isSorted = currentStep?.sorted?.includes(idx);
              const isComparing = currentStep?.comparing?.includes(idx);
              const isSwapped = currentStep?.swapped?.includes(idx);
              const isPivot = currentStep?.pivot === idx;
              const isMerging = currentStep?.merging?.includes(idx);
              const isActive = isComparing || isSwapped || isPivot || isMerging || isSorted;

              return (
                <div key={idx} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{
                    fontSize: displayArray.length <= 8 ? 13 : displayArray.length <= 15 ? 11 : displayArray.length <= 25 ? 9 : 7,
                    fontWeight: isActive ? 800 : 500,
                    color: isActive ? barColor : '#4b5563',
                    fontFamily: 'monospace',
                    lineHeight: 1,
                    transition: 'color 0.08s ease, font-weight 0.08s ease',
                    textShadow: isActive ? `0 0 8px ${barColor}60` : 'none',
                  }}>
                    {val}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Progress bar ── */}
      {steps.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, background: '#1e293b', borderRadius: 2, height: 4 }}>
            <div style={{ background: '#22d3ee', height: 4, borderRadius: 2, transition: 'width 0.1s', width: `${progressPct}%` }} />
          </div>
          <span style={{ color: '#334155', fontSize: 11, fontFamily: "'JetBrains Mono', monospace", flexShrink: 0 }}>{stepIdx} / {steps.length - 1}</span>
        </div>
      )}
    </div>
  );
}
