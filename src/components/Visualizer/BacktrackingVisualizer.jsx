import { useState, useRef, useEffect } from 'react';
import { getNQueensPhases, getMazeSteps, getSudokuSteps } from '../../algorithms/backtracking/backtrackSteps';

const STEP_FNS = {
  nqueens: () => ({ steps: null, given: null, phases: getNQueensPhases() }),
  maze:    () => ({ steps: getMazeSteps(), given: null, phases: null }),
  sudoku:  () => { const r = getSudokuSteps(); return { steps: r.steps, given: r.given, phases: null }; },
};

// ── N-Queens cell color ──
function getQueensCellStyle(r, c, step, n) {
  const isLight = (r + c) % 2 === 0;
  const baseLight = '#f0d9b5';
  const baseDark  = '#b58863';

  if (!step) return { background: isLight ? baseLight : baseDark };

  const board = step.board || [];

  // Solution found — all queens green
  if (step.done || step.allDone) {
    if (board[r]?.[c]) return { background: '#22c55e', boxShadow: '0 0 12px rgba(34,197,94,0.6)' };
    return { background: isLight ? baseLight : baseDark };
  }
  // Currently trying this cell
  if (step.trying?.[0] === r && step.trying?.[1] === c)
    return { background: '#facc15', boxShadow: '0 0 10px rgba(250,204,21,0.5)' };
  // Conflict — not safe
  if (step.conflict?.[0] === r && step.conflict?.[1] === c)
    return { background: '#ef4444', boxShadow: '0 0 10px rgba(239,68,68,0.5)' };
  // Backtracking from this cell
  if (step.backtrack?.[0] === r && step.backtrack?.[1] === c)
    return { background: '#f97316', boxShadow: '0 0 10px rgba(249,115,22,0.5)' };
  // Queen placed here
  if (board[r]?.[c])
    return { background: '#6366f1', boxShadow: '0 0 10px rgba(99,102,241,0.5)' };

  return { background: isLight ? baseLight : baseDark };
}

// ── Maze cell style ──
function getMazeCellStyle(r, c, step) {
  if (!step) return { background: '#1f2937' };
  const { maze, sol, current, backtrack, done } = step;

  if (!maze?.[r]?.[c]) return { background: '#030712', border: '1px solid #111827' }; // wall

  if (done && current?.[0] === r && current?.[1] === c)
    return { background: '#22c55e', boxShadow: '0 0 16px rgba(34,197,94,0.7)' };
  if (current?.[0] === r && current?.[1] === c)
    return { background: '#facc15', boxShadow: '0 0 12px rgba(250,204,21,0.6)' };
  if (backtrack?.[0] === r && backtrack?.[1] === c)
    return { background: '#ef4444', boxShadow: '0 0 10px rgba(239,68,68,0.5)' };
  if (sol?.[r]?.[c])
    return { background: '#6366f1', boxShadow: '0 0 8px rgba(99,102,241,0.4)' };

  return { background: '#374151' }; // open path
}

// ── Mini solution board (shown after all solutions found) ──
function SolutionBoard({ board, index }) {
  const n = board.length;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <p style={{ fontSize: 12, fontWeight: 700, color: '#22c55e', margin: 0 }}>Solution {index}</p>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 2, border: '2px solid rgba(34,197,94,0.4)', borderRadius: 6, overflow: 'hidden' }}>
        {Array.from({ length: n }, (_, r) =>
          Array.from({ length: n }, (_, c) => {
            const isLight = (r + c) % 2 === 0;
            return (
              <div key={`${r}-${c}`} style={{
                width: 36, height: 36,
                background: board[r][c] ? '#22c55e' : isLight ? '#f0d9b5' : '#b58863',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18,
              }}>
                {board[r][c] ? '♛' : ''}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function BacktrackingVisualizer({ algorithm }) {
  const [steps,    setSteps]    = useState([]);
  const [stepIdx,  setStepIdx]  = useState(0);
  const [running,  setRunning]  = useState(false);
  const [speed,    setSpeed]    = useState(200);
  const [stepMode, setStepMode] = useState(false);
  const [given,    setGiven]    = useState(null);
  const [phases,   setPhases]   = useState(null);   // N-Queens: array of phase objects
  const [phaseIdx, setPhaseIdx] = useState(0);       // which phase currently showing
  const intervalRef = useRef(null);

  const currentStep  = steps[stepIdx];
  const n            = algorithm === 'nqueens' ? 4 : 5;
  const totalPhases  = phases ? phases.length : 0;
  const phasesDone   = phases && phaseIdx >= totalPhases;

  const runSteps = (s, fromIdx = 0) => {
    clearInterval(intervalRef.current);
    let idx = fromIdx;
    intervalRef.current = setInterval(() => {
      idx++;
      setStepIdx(idx);
      if (idx >= s.length - 1) { clearInterval(intervalRef.current); setRunning(false); }
    }, speed);
  };

  const start = () => {
    const result = STEP_FNS[algorithm]();
    if (result.given) setGiven(result.given);

    if (result.phases) {
      // N-Queens phase mode
      setPhases(result.phases);
      setPhaseIdx(0);
      const s = result.phases[0].steps;
      setSteps(s); setStepIdx(0); setRunning(true);
      if (stepMode) { setRunning(false); return; }
      runSteps(s, 0);
    } else {
      // Maze / Sudoku — single run
      setPhases(null);
      const s = result.steps;
      setSteps(s); setStepIdx(0); setRunning(true);
      if (stepMode) { setRunning(false); return; }
      runSteps(s, 0);
    }
  };

  const nextPhase = () => {
    if (!phases) return;
    const next = phaseIdx + 1;
    if (next >= phases.length) return;
    setPhaseIdx(next);
    const s = phases[next].steps;
    setSteps(s); setStepIdx(0); setRunning(true);
    runSteps(s, 0);
  };

  const pause  = () => { clearInterval(intervalRef.current); setRunning(false); };
  const resume = () => {
    setRunning(true);
    runSteps(steps, stepIdx);
  };

  const stepFwd = () => {
    if (stepIdx < steps.length - 1) {
      setStepIdx(i => i + 1);
    } else if (phases && phaseIdx < totalPhases - 1) {
      // Auto-advance to next phase in step mode
      const next = phaseIdx + 1;
      setPhaseIdx(next);
      setSteps(phases[next].steps);
      setStepIdx(0);
    }
  };
  const stepBwd = () => { if (stepIdx > 0) setStepIdx(i => i - 1); };

  const reset = () => {
    clearInterval(intervalRef.current);
    setSteps([]); setStepIdx(0); setRunning(false);
    setPhases(null); setPhaseIdx(0);
  };

  useEffect(() => { reset(); }, [algorithm]);
  useEffect(() => () => clearInterval(intervalRef.current), []);

  const progressPct = steps.length > 1 ? (stepIdx / (steps.length - 1)) * 100 : 0;

  // Explanation text
  const msg = currentStep?.message || (steps.length === 0 ? 'Press ▶ Start to begin' : '');
  const msgColor = currentStep?.done || currentStep?.allDone ? '#4ade80'
    : currentStep?.backtrack ? '#f97316'
    : currentStep?.conflict  ? '#f87171'
    : currentStep?.placed    ? '#818cf8'
    : '#fde047';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── Controls ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>

        {/* Step mode toggle */}
        <button onClick={() => { setStepMode(s => !s); reset(); }}
          style={{ padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', background: stepMode ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.05)', border: stepMode ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.1)', color: stepMode ? '#c084fc' : '#9ca3af' }}>
          {stepMode ? '🔢 Step Mode ON' : '🔢 Step Mode'}
        </button>

        {stepMode ? (
          <>
            <button onClick={() => {
              if (steps.length === 0) {
                // Load steps first
                const r = STEP_FNS[algorithm]();
                if (r.given) setGiven(r.given);
                if (r.phases) {
                  setPhases(r.phases); setPhaseIdx(0);
                  setSteps(r.phases[0].steps); setStepIdx(0);
                } else {
                  setSteps(r.steps); setStepIdx(0);
                }
              } else {
                stepBwd();
              }
            }}
              disabled={stepIdx === 0 && steps.length > 0}
              style={{ padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', opacity: stepIdx === 0 && steps.length > 0 ? 0.4 : 1 }}>
              ← Prev
            </button>
            <button onClick={() => {
              if (steps.length === 0) {
                // Load steps first
                const r = STEP_FNS[algorithm]();
                if (r.given) setGiven(r.given);
                if (r.phases) {
                  setPhases(r.phases); setPhaseIdx(0);
                  setSteps(r.phases[0].steps); setStepIdx(0);
                } else {
                  setSteps(r.steps); setStepIdx(0);
                }
              } else {
                stepFwd();
              }
            }}
              disabled={steps.length > 0 && stepIdx >= steps.length - 1 && (phaseIdx >= totalPhases - 1 || !phases)}
              style={{ padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.4)', color: '#a5b4fc', opacity: steps.length > 0 && stepIdx >= steps.length - 1 && (phaseIdx >= totalPhases - 1 || !phases) ? 0.4 : 1 }}>
              Next →
            </button>
          </>
        ) : (
          <>
            {steps.length === 0 ? (
              <button onClick={start}
                style={{ padding: '7px 18px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', border: 'none', color: '#fff' }}>
                ▶ Start
              </button>
            ) : running ? (
              <button onClick={pause}
                style={{ padding: '7px 18px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: 'rgba(234,179,8,0.2)', border: '1px solid rgba(234,179,8,0.4)', color: '#fbbf24' }}>
                ⏸ Pause
              </button>
            ) : (
              <button onClick={resume} disabled={stepIdx >= steps.length - 1}
                style={{ padding: '7px 18px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.4)', color: '#4ade80', opacity: stepIdx >= steps.length - 1 ? 0.5 : 1 }}>
                ▶ Resume
              </button>
            )}
          </>
        )}

        <button onClick={reset}
          style={{ padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}>
          ↺ Reset
        </button>

        {!stepMode && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 12, color: '#6b7280' }}>Speed</span>
            <input type="range" min="50" max="800" step="50" value={850 - speed}
              onChange={e => setSpeed(850 - Number(e.target.value))}
              style={{ width: 80, accentColor: '#6366f1' }} />
          </div>
        )}
      </div>

      {/* ── Step explanation ── */}
      <div style={{
        minHeight: 40, padding: '9px 14px', borderRadius: 10,
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        fontSize: 13, fontWeight: 600, fontFamily: 'monospace',
        color: steps.length > 0 ? msgColor : '#374151',
        transition: 'color 0.15s', lineHeight: 1.5,
      }}>
        {msg}
      </div>

      {/* ── N-Queens Board ── */}
      {algorithm === 'nqueens' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Phase indicator */}
          {phases && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', borderRadius: 10, background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                {phases.map((_, i) => (
                  <span key={i} style={{
                    fontSize: 12, fontWeight: 700, padding: '3px 12px', borderRadius: 999,
                    background: i === phaseIdx ? 'rgba(99,102,241,0.3)' : i < phaseIdx ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.05)',
                    color:      i === phaseIdx ? '#a5b4fc' : i < phaseIdx ? '#4ade80' : '#4b5563',
                    border:     `1px solid ${i === phaseIdx ? 'rgba(99,102,241,0.4)' : i < phaseIdx ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  }}>
                    {i < phaseIdx ? '✓ ' : i === phaseIdx ? '▶ ' : ''}Solution {i + 1}
                  </span>
                ))}
              </div>
              {/* Next Solution button — shown when current phase is done and more phases exist */}
              {!running && steps.length > 0 && stepIdx >= steps.length - 1 && phaseIdx < totalPhases - 1 && (
                <button onClick={nextPhase}
                  style={{ padding: '6px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: 'linear-gradient(135deg,#22c55e,#16a34a)', border: 'none', color: '#fff' }}>
                  Next Solution →
                </button>
              )}
              {!running && steps.length > 0 && stepIdx >= steps.length - 1 && phaseIdx >= totalPhases - 1 && (
                <span style={{ fontSize: 12, color: '#4ade80', fontWeight: 700 }}>🎉 All solutions found!</span>
              )}
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ border: '3px solid #92400e', borderRadius: 4, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)` }}>
                {Array.from({ length: n }, (_, r) =>
                  Array.from({ length: n }, (_, c) => {
                    const cellStyle = getQueensCellStyle(r, c, currentStep, n);
                    const hasQueen  = currentStep?.board?.[r]?.[c];
                    return (
                      <div key={`${r}-${c}`} style={{
                        width: 72, height: 72,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 36, transition: 'background 0.15s, box-shadow 0.15s',
                        position: 'relative',
                        ...cellStyle,
                      }}>
                        {hasQueen && (
                          <span style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))', lineHeight: 1 }}>♛</span>
                        )}
                        {/* Row/col labels */}
                        {c === 0 && (
                          <span style={{ position: 'absolute', top: 3, left: 4, fontSize: 10, color: 'rgba(0,0,0,0.35)', fontWeight: 700 }}>{r}</span>
                        )}
                        {r === n-1 && (
                          <span style={{ position: 'absolute', bottom: 3, right: 4, fontSize: 10, color: 'rgba(0,0,0,0.35)', fontWeight: 700 }}>{c}</span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Solution found — show current solution board highlighted */}
          {currentStep?.done && (
            <div style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 12, padding: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#4ade80', marginBottom: 4 }}>
                🎉 Solution {phaseIdx + 1} of {totalPhases} found!
              </p>
              {phaseIdx < totalPhases - 1 && (
                <p style={{ fontSize: 12, color: '#6b7280' }}>Press "Next Solution →" to find Solution {phaseIdx + 2}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ── Sudoku Board ── */}
      {algorithm === 'sudoku' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Stats bar */}
          {steps.length > 0 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {[
                { label: 'Filled', value: currentStep?.board ? currentStep.board.flat().filter(v => v !== 0).length : 0, color: '#4ade80' },
                { label: 'Empty',  value: currentStep?.board ? currentStep.board.flat().filter(v => v === 0).length : 81, color: '#6b7280' },
                { label: 'Step',   value: `${stepIdx + 1} / ${steps.length}`, color: '#818cf8' },
              ].map(s => (
                <div key={s.label} style={{ padding: '6px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', textAlign: 'center' }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.value}</span>
                  <span style={{ fontSize: 11, color: '#6b7280', marginLeft: 6 }}>{s.label}</span>
                </div>
              ))}
              {/* Current action badge */}
              {currentStep && (
                <div style={{ padding: '6px 14px', borderRadius: 8, fontWeight: 700, fontSize: 12,
                  background: currentStep.done ? 'rgba(34,197,94,0.12)' : currentStep.placed ? 'rgba(99,102,241,0.12)' : currentStep.conflict ? 'rgba(239,68,68,0.12)' : currentStep.backtrack ? 'rgba(249,115,22,0.12)' : 'rgba(250,204,21,0.08)',
                  color: currentStep.done ? '#4ade80' : currentStep.placed ? '#a5b4fc' : currentStep.conflict ? '#f87171' : currentStep.backtrack ? '#fb923c' : '#fde047',
                  border: `1px solid ${currentStep.done ? 'rgba(34,197,94,0.25)' : currentStep.placed ? 'rgba(99,102,241,0.25)' : currentStep.conflict ? 'rgba(239,68,68,0.25)' : currentStep.backtrack ? 'rgba(249,115,22,0.25)' : 'rgba(250,204,21,0.2)'}`,
                }}>
                  {currentStep.done ? '🎉 Solved!' : currentStep.placed ? `✓ Placed ${currentStep.placed[2]} at (${currentStep.placed[0]},${currentStep.placed[1]})` : currentStep.conflict ? `✗ ${currentStep.conflict[2]} conflicts at (${currentStep.conflict[0]},${currentStep.conflict[1]})` : currentStep.backtrack ? `↩ Backtrack (${currentStep.backtrack[0]},${currentStep.backtrack[1]})` : currentStep.trying ? `Trying ${currentStep.trying[2]} at (${currentStep.trying[0]},${currentStep.trying[1]})` : ''}
                </div>
              )}
            </div>
          )}

          {/* Board */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ border: '3px solid #6b7280', borderRadius: 8, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.6)' }}>
              {Array.from({ length: 9 }, (_, r) => (
                <div key={r} style={{ display: 'flex', borderBottom: r === 8 ? 'none' : r === 2 || r === 5 ? '3px solid #6b7280' : '1px solid #374151' }}>
                  {Array.from({ length: 9 }, (_, c) => {
                    const board      = currentStep?.board;
                    const val        = board ? board[r][c] : 0;
                    const isGiven    = given?.[r]?.[c];
                    const isTrying   = currentStep?.trying?.[0] === r && currentStep?.trying?.[1] === c;
                    const isPlaced   = currentStep?.placed?.[0] === r && currentStep?.placed?.[1] === c;
                    const isConflict = currentStep?.conflict?.[0] === r && currentStep?.conflict?.[1] === c;
                    const isBacktrack= currentStep?.backtrack?.[0] === r && currentStep?.backtrack?.[1] === c;
                    const isDone     = currentStep?.done;

                    // Same 3×3 box as active cell?
                    const activeR = currentStep?.trying?.[0] ?? currentStep?.placed?.[0] ?? currentStep?.conflict?.[0] ?? currentStep?.backtrack?.[0];
                    const activeC = currentStep?.trying?.[1] ?? currentStep?.placed?.[1] ?? currentStep?.conflict?.[1] ?? currentStep?.backtrack?.[1];
                    const sameBox = activeR !== undefined && Math.floor(r/3) === Math.floor(activeR/3) && Math.floor(c/3) === Math.floor(activeC/3);
                    const sameRowCol = activeR !== undefined && (r === activeR || c === activeC);

                    let bg = '#0d1117', color = '#6b7280', fw = 400, shadow = 'none', scale = 1;

                    if (isGiven)     { bg = '#1a2332'; color = '#e2e8f0'; fw = 800; }
                    else if (val !== 0 && !isGiven) { bg = '#0d1117'; color = '#818cf8'; fw = 600; }

                    if (sameBox && !isGiven && !isTrying && !isPlaced && !isConflict && !isBacktrack)
                      bg = 'rgba(99,102,241,0.06)';
                    if (sameRowCol && !isGiven && !isTrying && !isPlaced && !isConflict && !isBacktrack)
                      bg = 'rgba(99,102,241,0.08)';

                    if (isTrying)    { bg = 'rgba(250,204,21,0.18)'; color = '#fde047'; fw = 800; shadow = '0 0 12px rgba(250,204,21,0.4)'; scale = 1.05; }
                    if (isConflict)  { bg = 'rgba(239,68,68,0.2)';   color = '#f87171'; fw = 800; shadow = '0 0 12px rgba(239,68,68,0.5)'; }
                    if (isPlaced)    { bg = 'rgba(99,102,241,0.25)'; color = '#a5b4fc'; fw = 800; shadow = '0 0 14px rgba(99,102,241,0.5)'; scale = 1.05; }
                    if (isBacktrack) { bg = 'rgba(249,115,22,0.2)';  color = '#fb923c'; fw = 700; shadow = '0 0 10px rgba(249,115,22,0.4)'; }
                    if (isDone && !isGiven && val !== 0) { bg = 'rgba(34,197,94,0.15)'; color = '#4ade80'; fw = 700; }

                    return (
                      <div key={c} style={{
                        width: 44, height: 44,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: isGiven ? 17 : 16,
                        fontWeight: fw, color, background: bg,
                        borderRight: c === 8 ? 'none' : c === 2 || c === 5 ? '3px solid #6b7280' : '1px solid #374151',
                        transition: 'background 0.1s, color 0.1s, box-shadow 0.1s',
                        boxShadow: shadow,
                        transform: `scale(${scale})`,
                        position: 'relative',
                        zIndex: scale > 1 ? 1 : 0,
                      }}>
                        {val !== 0 ? val : (isTrying ? <span style={{ fontSize: 11, opacity: 0.6 }}>{currentStep.trying[2]}</span> : '')}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Solved banner */}
          {currentStep?.done && (
            <div style={{ padding: '14px 20px', borderRadius: 12, background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', textAlign: 'center' }}>
              <p style={{ fontSize: 16, fontWeight: 800, color: '#4ade80', margin: 0 }}>🎉 Sudoku Solved!</p>
              <p style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>All 81 cells filled correctly — every row, column, and 3×3 box has digits 1–9</p>
            </div>
          )}
        </div>
      )}

      {/* ── Maze ── */}
      {algorithm === 'maze' && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {Array.from({ length: n }, (_, r) => (
              <div key={r} style={{ display: 'flex', gap: 4 }}>
                {Array.from({ length: n }, (_, c) => {
                  const cellStyle = getMazeCellStyle(r, c, currentStep);
                  const isStart = r === 0 && c === 0;
                  const isEnd   = r === n-1 && c === n-1;
                  const isWall  = !currentStep?.maze?.[r]?.[c] && steps.length > 0;
                  const mazeRef = steps.length > 0 ? currentStep?.maze : [[1,0,0,0,0],[1,1,0,1,0],[0,1,0,0,0],[0,1,1,1,0],[0,0,0,1,1]];
                  const wall    = mazeRef?.[r]?.[c] === 0;
                  return (
                    <div key={c} style={{
                      width: 64, height: 64,
                      borderRadius: 8,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 24, fontWeight: 700,
                      transition: 'background 0.15s, box-shadow 0.15s',
                      background: wall ? '#030712' : (cellStyle.background || '#374151'),
                      boxShadow: cellStyle.boxShadow || 'none',
                      border: wall ? '1px solid #111827' : '1px solid rgba(255,255,255,0.06)',
                    }}>
                      {isStart ? '🐭' : isEnd ? '🧀' : ''}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Legend — only for maze ── */}
      {algorithm === 'maze' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {[
            ['#facc15', 'Current'],
            ['#6366f1', 'Path'],
            ['#ef4444', 'Backtrack'],
            ['#22c55e', 'Found!'],
            ['#030712', 'Wall'],
          ].map(([color, label]) => (
            <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#6b7280' }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: color, display: 'inline-block', border: color === '#030712' ? '1px solid #374151' : 'none' }} />
              {label}
            </span>
          ))}
        </div>
      )}

      {/* ── Progress ── */}
      {steps.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.06)' }}>
            <div style={{ height: '100%', borderRadius: 999, background: 'linear-gradient(90deg,#6366f1,#8b5cf6)', width: `${progressPct}%`, transition: 'width 0.1s ease' }} />
          </div>
          <span style={{ fontSize: 11, color: '#4b5563', fontFamily: 'monospace' }}>{stepIdx}/{steps.length - 1}</span>
        </div>
      )}
    </div>
  );
}
