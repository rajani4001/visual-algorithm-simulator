import { useState, useRef, useCallback, useEffect } from 'react';
import {
  getLinearSearchSteps,
  getBinarySearchSteps,
  getJumpSearchSteps,
  getInterpolationSearchSteps,
  getLinearSearchDescSteps,
  getBinarySearchDescSteps,
  getJumpSearchDescSteps,
  getInterpolationSearchDescSteps,
} from '../../algorithms/searching/searchSteps';

// Pick the right step function based on algorithm + order
function getStepFn(algorithm, order) {
  if (order === 'desc') {
    return {
      linear:        getLinearSearchDescSteps,
      binary:        getBinarySearchDescSteps,
      jump:          getJumpSearchDescSteps,
      interpolation: getInterpolationSearchDescSteps,
    }[algorithm];
  }
  return {
    linear:        getLinearSearchSteps,
    binary:        getBinarySearchSteps,
    jump:          getJumpSearchSteps,
    interpolation: getInterpolationSearchSteps,
  }[algorithm];
}

// Bar color per state
function getBarColor(idx, step) {
  if (!step) return '#6366f1';
  if (step.found === idx)                                          return '#22c55e';
  if (step.comparing?.includes(idx))                              return '#facc15';
  if (step.low === idx || step.high === idx)                       return '#a855f7';
  if (step.range && idx >= step.range[0] && idx <= step.range[1]) return '#3b82f6';
  return '#6366f1';
}

// Live explanation text
function getExplanation(step, array, target, algorithm, order) {
  if (!step) return null;

  if (step.done) {
    if (step.found >= 0) {
      return {
        text: `✅ Found  ${target}  at index ${step.found}  →  arr[${step.found}] = ${array[step.found]}`,
        bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)', color: '#4ade80',
      };
    }
    return {
      text: `❌ ${target} not found in the array`,
      bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', color: '#f87171',
    };
  }

  if (step.comparing?.length) {
    const idx = step.comparing[0];
    const val = array[idx];

    if (algorithm === 'binary' || algorithm === 'interpolation') {
      const rel = val === target ? '=' : val < target ? '<' : '>';
      let next = '';
      if (val !== target) {
        if (order === 'asc') next = val < target ? '→ search right half' : '→ search left half';
        else                 next = val > target ? '→ search right half' : '→ search left half';
      }
      return {
        text: `🔍 Checking mid  arr[${idx}] = ${val}  ${rel}  target ${target}  ${next}`,
        bg: 'rgba(250,204,21,0.08)', border: 'rgba(250,204,21,0.3)', color: '#fde047',
      };
    }

    if (algorithm === 'jump') {
      return {
        text: `🦘 Jump block check:  arr[${idx}] = ${val}  vs  target ${target}`,
        bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.3)', color: '#60a5fa',
      };
    }

    // Linear
    return {
      text: `🔍 Checking  arr[${idx}] = ${val}  ${val === target ? '= target ✓' : '≠ target, move next'}`,
      bg: 'rgba(250,204,21,0.08)', border: 'rgba(250,204,21,0.3)', color: '#fde047',
    };
  }

  return null;
}

export default function SearchingVisualizer({ algorithm }) {
  const [array,   setArray]   = useState([]);
  const [order,   setOrder]   = useState('asc');
  const [target,  setTarget]  = useState('');
  const [steps,   setSteps]   = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed,   setSpeed]   = useState(400);
  const [message, setMessage] = useState('');
  const intervalRef = useRef(null);

  const needsSorted = algorithm !== 'linear';

  // Generate array sorted in chosen order
  const generateArray = useCallback(() => {
    const raw = Array.from({ length: 18 }, () => Math.floor(Math.random() * 85) + 10);
    const sorted = [...raw].sort((a, b) => order === 'asc' ? a - b : b - a);
    // Linear search: use sorted anyway so bars look clean; search still works on any order
    setArray(sorted);
    setSteps([]); setStepIdx(0); setRunning(false); setMessage('');
    clearInterval(intervalRef.current);
  }, [order]);

  useEffect(() => { generateArray(); }, [generateArray, algorithm]);

  const currentStep = steps[stepIdx];
  const maxVal = Math.max(...array, 1);

  const handleSearch = () => {
    const t = parseInt(target);
    if (isNaN(t)) { setMessage('Enter a valid target number'); return; }

    const fn = getStepFn(algorithm, order);
    const s  = fn(array, t);

    setSteps(s); setStepIdx(0); setRunning(true); setMessage('');
    clearInterval(intervalRef.current);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      setStepIdx(idx);
      if (s[idx]?.done) {
        clearInterval(intervalRef.current);
        setRunning(false);
        setMessage(
          s[idx].found >= 0
            ? `✅ Found ${t} at index ${s[idx].found}`
            : `❌ ${t} not found in array`
        );
      }
      if (idx >= s.length - 1) { clearInterval(intervalRef.current); setRunning(false); }
    }, speed);
  };

  const reset = () => { generateArray(); setTarget(''); setMessage(''); };
  useEffect(() => () => clearInterval(intervalRef.current), []);

  const explanation = getExplanation(currentStep, array, parseInt(target), algorithm, order);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Controls ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>

        <button onClick={generateArray}
          style={{ padding: '7px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: '#d1d5db', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          🎲 Generate New
        </button>

        {/* Ascending / Descending toggle */}
        <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid #1e293b' }}>
          {[
            { val: 'asc',  label: '↑ Ascending' },
            { val: 'desc', label: '↓ Descending' },
          ].map((o, i) => (
            <button key={o.val}
              onClick={() => setOrder(o.val)}
              style={{
                padding: '7px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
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

        {/* Target input */}
        <input
          type="number" value={target}
          onChange={e => setTarget(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="Target value"
          style={{ padding: '7px 12px', borderRadius: 8, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: 13, width: 120, outline: 'none' }}
        />

        <button onClick={handleSearch} disabled={running}
          style={{ padding: '7px 16px', borderRadius: 8, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', border: 'none', color: '#fff', fontSize: 13, fontWeight: 700, cursor: running ? 'not-allowed' : 'pointer', opacity: running ? 0.6 : 1 }}>
          🔍 Search
        </button>

        <button onClick={reset}
          style={{ padding: '7px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          ↺ Reset
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ color: '#6b7280', fontSize: 12 }}>Speed</span>
          <input type="range" min="50" max="1200" step="50" value={1250 - speed}
            onChange={e => setSpeed(1250 - Number(e.target.value))}
            style={{ width: 80, accentColor: '#6366f1' }} />
        </div>
      </div>

      {/* ── Info note ── */}
      <div style={{ fontSize: 12, color: '#6b7280', padding: '6px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {needsSorted
          ? <>ℹ️ {algorithm.charAt(0).toUpperCase() + algorithm.slice(1)} Search requires a sorted array · Order: <span style={{ color: '#818cf8', fontWeight: 700 }}>{order === 'asc' ? 'Ascending ↑ (low → high)' : 'Descending ↓ (high → low)'}</span></>
          : <>ℹ️ Linear Search works on any order · Currently: <span style={{ color: '#818cf8', fontWeight: 700 }}>{order === 'asc' ? 'Ascending ↑' : 'Descending ↓'}</span></>
        }
      </div>

      {/* ── Step explanation ── */}
      <div style={{
        minHeight: 42, padding: '10px 16px', borderRadius: 10,
        border: `1px solid ${explanation ? explanation.border : 'rgba(255,255,255,0.07)'}`,
        background: explanation ? explanation.bg : 'rgba(255,255,255,0.02)',
        color: explanation ? explanation.color : '#4b5563',
        fontSize: 13, fontWeight: 600, fontFamily: 'monospace',
        transition: 'all 0.2s ease', lineHeight: 1.5,
      }}>
        {explanation ? explanation.text : 'Enter a target value and press 🔍 Search'}
      </div>

      {/* ── Bar Graph ── */}
      <div style={{ background: '#0a0f1e', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', padding: '12px 12px 0' }}>

        {/* Bars */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 160 }}>
          {array.map((val, idx) => {
            const color     = getBarColor(idx, currentStep);
            const heightPct = (val / maxVal) * 100;
            const isActive  = currentStep?.comparing?.includes(idx) || currentStep?.found === idx;
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                {/* Value label inside bar (only when tall enough) */}
                {heightPct > 18 && (
                  <span style={{ fontSize: array.length <= 12 ? 10 : 8, fontWeight: 700, color: '#fff', marginBottom: 2, lineHeight: 1, opacity: 0.9 }}>
                    {val}
                  </span>
                )}
                <div style={{
                  width: '100%',
                  height: `${heightPct}%`,
                  minHeight: 4,
                  backgroundColor: color,
                  borderRadius: '3px 3px 0 0',
                  transition: 'background-color 0.15s ease',
                  boxShadow: isActive ? `0 0 14px ${color}90` : 'none',
                }} />
              </div>
            );
          })}
        </div>

        {/* Numbers below bars */}
        <div style={{ display: 'flex', gap: 3, padding: '6px 0 8px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {array.map((val, idx) => {
            const color     = getBarColor(idx, currentStep);
            const isActive  = currentStep?.comparing?.includes(idx)
                           || currentStep?.found === idx
                           || currentStep?.low   === idx
                           || currentStep?.high  === idx
                           || (currentStep?.range && idx >= currentStep.range[0] && idx <= currentStep.range[1]);
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{
                  fontSize:   array.length <= 12 ? 12 : array.length <= 18 ? 10 : 8,
                  fontWeight: isActive ? 800 : 500,
                  color:      isActive ? color : '#4b5563',
                  fontFamily: 'monospace',
                  lineHeight: 1,
                  transition: 'color 0.15s ease',
                  textShadow: isActive ? `0 0 8px ${color}70` : 'none',
                }}>
                  {val}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Index row ── */}
      <div style={{ display: 'flex', gap: 3, padding: '0 12px' }}>
        {array.map((_, idx) => (
          <div key={idx} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 9, color: '#374151', fontFamily: 'monospace' }}>{idx}</span>
          </div>
        ))}
      </div>

      {/* ── Result message ── */}
      {message && (
        <div style={{
          padding: '10px 16px', borderRadius: 10, fontSize: 13, fontWeight: 700,
          background: message.includes('✅') ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
          border: `1px solid ${message.includes('✅') ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
          color: message.includes('✅') ? '#4ade80' : '#f87171',
        }}>
          {message}
        </div>
      )}

      {/* ── Legend ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {[
          ['#6366f1', 'Default'],
          ['#facc15', 'Comparing'],
          ['#22c55e', 'Found'],
          ['#a855f7', 'Boundary (low/high)'],
          ['#3b82f6', 'Jump Block'],
        ].map(([color, label]) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#6b7280' }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: color, display: 'inline-block' }} />
            {label}
          </span>
        ))}
      </div>

      {/* ── Progress bar ── */}
      {steps.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.06)' }}>
            <div style={{
              height: '100%', borderRadius: 999,
              background: 'linear-gradient(90deg,#6366f1,#8b5cf6)',
              width: `${(stepIdx / Math.max(steps.length - 1, 1)) * 100}%`,
              transition: 'width 0.1s ease',
            }} />
          </div>
          <span style={{ fontSize: 11, color: '#4b5563', fontFamily: 'monospace' }}>{stepIdx}/{steps.length - 1}</span>
        </div>
      )}
    </div>
  );
}
