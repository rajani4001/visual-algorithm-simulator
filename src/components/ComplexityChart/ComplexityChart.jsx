const COMPLEXITIES = [
  { label: 'O(1)',       fn: () => 1,                  color: '#22c55e' },
  { label: 'O(log n)',   fn: n => Math.log2(n),         color: '#86efac' },
  { label: 'O(n)',       fn: n => n,                    color: '#6366f1' },
  { label: 'O(n log n)', fn: n => n * Math.log2(n),     color: '#f59e0b' },
  { label: 'O(n²)',      fn: n => n * n,                color: '#ef4444' },
];

const W = 420, H = 200, PAD = 36, N_MAX = 20;

export default function ComplexityChart({ highlight }) {
  const points = COMPLEXITIES.map(c => ({
    ...c,
    vals: Array.from({ length: N_MAX }, (_, i) => c.fn(i + 1)),
  }));

  const maxVal = Math.min(Math.max(...points.flatMap(p => p.vals)), N_MAX * N_MAX);
  const toX = n => PAD + ((n - 1) / (N_MAX - 1)) * (W - PAD * 2);
  const toY = v => H - PAD - (Math.min(v, maxVal) / maxVal) * (H - PAD * 2);

  return (
    <div className="rounded-2xl p-5"
      style={{ background: '#0a0f1e', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-white font-semibold text-sm">Time Complexity Growth</p>
        {highlight && (
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>
            Current: {highlight}
          </span>
        )}
      </div>

      <div className="overflow-x-auto">
        <svg width={W} height={H} style={{ display: 'block', maxWidth: '100%' }}>
          {/* Grid */}
          {[0.25, 0.5, 0.75, 1].map(t => (
            <line key={t}
              x1={PAD} y1={H - PAD - t * (H - PAD * 2)}
              x2={W - PAD} y2={H - PAD - t * (H - PAD * 2)}
              stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          ))}
          {/* Axes */}
          <line x1={PAD} y1={PAD / 2} x2={PAD} y2={H - PAD} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
          <line x1={PAD} y1={H - PAD} x2={W - PAD / 2} y2={H - PAD} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
          {/* Axis labels */}
          <text x={W / 2} y={H - 4} fill="#4b5563" fontSize="10" textAnchor="middle">Input Size (n)</text>
          <text x={10} y={H / 2} fill="#4b5563" fontSize="10" textAnchor="middle"
            transform={`rotate(-90, 10, ${H / 2})`}>Operations</text>

          {/* Lines */}
          {points.map(c => {
            const isHighlight = highlight && c.label === highlight;
            const d = c.vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i + 1)},${toY(v)}`).join(' ');
            return (
              <g key={c.label}>
                {isHighlight && (
                  <path d={d} fill="none" stroke={c.color} strokeWidth="6" opacity="0.15" strokeLinecap="round" />
                )}
                <path d={d} fill="none" stroke={c.color}
                  strokeWidth={isHighlight ? 2.5 : 1.5}
                  opacity={highlight && !isHighlight ? 0.2 : 1}
                  strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-3">
        {COMPLEXITIES.map(c => {
          const isHighlight = highlight && c.label === highlight;
          return (
            <span key={c.label} className="flex items-center gap-1.5 text-xs font-mono"
              style={{ color: isHighlight ? c.color : '#6b7280', fontWeight: isHighlight ? 700 : 400 }}>
              <span className="w-5 h-0.5 inline-block rounded" style={{ backgroundColor: c.color }} />
              {c.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
