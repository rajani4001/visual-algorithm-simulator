import { useState, useRef, useEffect } from 'react';

function getFibSteps(n) {
  const steps = [];
  const dp = Array(n + 1).fill(0);
  dp[0] = 0; if (n > 0) dp[1] = 1;
  steps.push({ dp: [...dp], current: 0 });
  if (n > 0) steps.push({ dp: [...dp], current: 1 });
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i-1] + dp[i-2];
    steps.push({ dp: [...dp], current: i, using: [i-1, i-2] });
  }
  steps.push({ dp: [...dp], current: null, done: true });
  return steps;
}

function getKnapsackSteps() {
  const weights = [1, 3, 4, 5], values = [1, 4, 5, 7], W = 7, n = 4;
  const steps = [];
  const dp = Array.from({ length: n+1 }, () => Array(W+1).fill(0));
  steps.push({ dp: dp.map(r => [...r]), i: 0, w: 0 });
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      dp[i][w] = weights[i-1] <= w
        ? Math.max(dp[i-1][w], values[i-1] + dp[i-1][w - weights[i-1]])
        : dp[i-1][w];
      steps.push({ dp: dp.map(r => [...r]), i, w, current: [i, w] });
    }
  }
  steps.push({ dp: dp.map(r => [...r]), done: true, weights, values, W });
  return steps;
}

function getLCSSteps() {
  const s1 = 'ABCBDAB', s2 = 'BDCAB';
  const m = s1.length, n = s2.length;
  const steps = [];
  const dp = Array.from({ length: m+1 }, () => Array(n+1).fill(0));
  steps.push({ dp: dp.map(r => [...r]), s1, s2 });
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = s1[i-1] === s2[j-1] ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);
      steps.push({ dp: dp.map(r => [...r]), current: [i, j], match: s1[i-1] === s2[j-1], s1, s2 });
    }
  }
  steps.push({ dp: dp.map(r => [...r]), done: true, s1, s2 });
  return steps;
}

const STEP_FNS = { fibonacci: () => getFibSteps(10), knapsack: getKnapsackSteps, lcs: getLCSSteps };

export default function DPVisualizer({ algorithm }) {
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(400);
  const intervalRef = useRef(null);

  const currentStep = steps[stepIdx];

  const start = () => {
    const s = STEP_FNS[algorithm]();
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
          <input type="range" min="50" max="1000" step="50" value={1050 - speed}
            onChange={e => setSpeed(1050 - Number(e.target.value))} style={{ width: 80, accentColor: '#22d3ee' }} />
        </div>
      </div>

      {/* Fibonacci */}
      {algorithm === 'fibonacci' && currentStep?.dp && (
        <div style={{ background: '#0b1020', border: '1px solid #1e293b', borderRadius: 12, padding: '16px', overflowX: 'auto' }}>
          <p style={{ color: '#475569', fontSize: 12, marginBottom: 14, fontFamily: "'JetBrains Mono', monospace" }}>DP Table (n=10)</p>
          <div style={{ display: 'flex', gap: 6 }}>
            {currentStep.dp.map((val, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: 8, fontSize: 13, fontWeight: 700, transition: 'all 0.2s',
                  fontFamily: "'JetBrains Mono', monospace",
                  background: i === currentStep.current ? '#fbbf24'
                    : currentStep.using?.includes(i) ? 'rgba(34,211,238,0.2)'
                    : val > 0 || i === 0 ? 'rgba(99,102,241,0.25)' : '#111827',
                  color: i === currentStep.current ? '#0b0f19'
                    : currentStep.using?.includes(i) ? '#22d3ee'
                    : val > 0 || i === 0 ? '#a5b4fc' : '#334155',
                  border: i === currentStep.current ? 'none'
                    : currentStep.using?.includes(i) ? '1px solid rgba(34,211,238,0.4)'
                    : '1px solid #1e293b',
                }}>
                  {val}
                </div>
                <span style={{ color: '#334155', fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{i}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Knapsack */}
      {algorithm === 'knapsack' && currentStep?.dp && (
        <div style={{ background: '#0b1020', border: '1px solid #1e293b', borderRadius: 12, padding: '16px', overflowX: 'auto' }}>
          <p style={{ color: '#475569', fontSize: 12, marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            weights=[1,3,4,5] · values=[1,4,5,7] · W=7
          </p>
          <table style={{ borderCollapse: 'collapse', fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            <thead>
              <tr>
                <th style={{ padding: '4px 8px', color: '#475569' }}>i\w</th>
                {Array.from({ length: 8 }, (_, w) => (
                  <th key={w} style={{ padding: '4px 8px', color: '#475569' }}>{w}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentStep.dp.map((row, i) => (
                <tr key={i}>
                  <td style={{ padding: '4px 8px', color: '#475569', fontWeight: 700 }}>{i}</td>
                  {row.map((val, w) => {
                    const isActive = currentStep.current?.[0] === i && currentStep.current?.[1] === w;
                    return (
                      <td key={w} style={{
                        padding: '4px 8px', textAlign: 'center', borderRadius: 4, transition: 'all 0.2s',
                        background: isActive ? '#fbbf24' : val > 0 ? 'rgba(99,102,241,0.2)' : '#0b0f19',
                        color: isActive ? '#0b0f19' : val > 0 ? '#a5b4fc' : '#334155',
                        fontWeight: isActive ? 800 : 400,
                      }}>
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* LCS */}
      {algorithm === 'lcs' && currentStep?.dp && (
        <div style={{ background: '#0b1020', border: '1px solid #1e293b', borderRadius: 12, padding: '16px', overflowX: 'auto' }}>
          <p style={{ color: '#475569', fontSize: 12, marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            s1="{currentStep.s1}" · s2="{currentStep.s2}"
          </p>
          <table style={{ borderCollapse: 'collapse', fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            <thead>
              <tr>
                <th style={{ padding: '4px 8px', color: '#475569' }}></th>
                <th style={{ padding: '4px 8px', color: '#475569' }}>""</th>
                {currentStep.s2?.split('').map((c, j) => (
                  <th key={j} style={{ padding: '4px 8px', color: '#818cf8' }}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentStep.dp.map((row, i) => (
                <tr key={i}>
                  <td style={{ padding: '4px 8px', color: '#818cf8', fontWeight: 700 }}>
                    {i === 0 ? '""' : currentStep.s1[i - 1]}
                  </td>
                  {row.map((val, j) => {
                    const isActive = currentStep.current?.[0] === i && currentStep.current?.[1] === j;
                    return (
                      <td key={j} style={{
                        padding: '4px 8px', textAlign: 'center', borderRadius: 4, transition: 'all 0.2s',
                        background: isActive
                          ? (currentStep.match ? '#22c55e' : '#fbbf24')
                          : val > 0 ? 'rgba(99,102,241,0.2)' : '#0b0f19',
                        color: isActive ? '#0b0f19' : val > 0 ? '#a5b4fc' : '#334155',
                        fontWeight: isActive ? 800 : 400,
                      }}>
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {steps.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 4, borderRadius: 2, background: '#1e293b' }}>
            <div style={{ height: '100%', borderRadius: 2, background: '#22d3ee', width: `${steps.length > 1 ? (stepIdx / (steps.length - 1)) * 100 : 0}%`, transition: 'width 0.1s' }} />
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#334155' }}>Step {stepIdx} / {steps.length - 1}</span>
        </div>
      )}
    </div>
  );
}
