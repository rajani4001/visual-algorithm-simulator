import { useState } from 'react';
import SearchingVisualizer from '../components/Visualizer/SearchingVisualizer';
import AlgoInfo from '../components/InfoPanel/AlgoInfo';
import QuizPanel from '../components/Quiz/QuizPanel';
import { searchingAlgorithms } from '../data/searchingData';
import { useProgress } from '../context/ProgressContext';

const ALGOS = [
  { key: 'linear',        label: 'Linear Search' },
  { key: 'binary',        label: 'Binary Search' },
  { key: 'jump',          label: 'Jump Search' },
  { key: 'interpolation', label: 'Interpolation Search' },
];

const ALGO_INFO = [
  { key: 'linear',        label: 'Linear Search',        color: '#22d3ee', supports: ['Unsorted', 'Ascending ↑', 'Descending ↓'], note: 'Works on any array order.' },
  { key: 'binary',        label: 'Binary Search',        color: '#818cf8', supports: ['Ascending ↑', 'Descending ↓'],              note: 'Requires sorted array.' },
  { key: 'jump',          label: 'Jump Search',          color: '#a78bfa', supports: ['Ascending ↑', 'Descending ↓'],              note: 'Requires sorted array.' },
  { key: 'interpolation', label: 'Interpolation Search', color: '#34d399', supports: ['Ascending ↑', 'Descending ↓'],              note: 'Best on uniform sorted data.' },
];

const ALL_ORDERS = ['Unsorted', 'Ascending ↑', 'Descending ↓'];

export default function SearchingPage() {
  const [selected, setSelected] = useState('linear');
  const [rightTab, setRightTab] = useState('info');
  const { markLearned, isLearned } = useProgress();

  return (
    <div style={{ minHeight: '100vh', background: '#0b0f19', color: '#e2e8f0' }}>

      {/* Page header */}
      <div style={{ borderBottom: '1px solid #1e293b', padding: '20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.18)', flexShrink: 0 }}>◎</div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>Searching Algorithms</h1>
            <p style={{ color: '#475569', fontSize: 12, margin: '2px 0 0', fontFamily: "'JetBrains Mono', monospace" }}>enter a target value and watch it get found</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '20px 16px' }}>

        {/* Order support grid */}
        <div style={{ marginBottom: 20, padding: '18px 20px', borderRadius: 12, background: '#111827', border: '1px solid #1e293b' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>Array Order Support</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 10 }}>
            {ALGO_INFO.map(algo => (
              <div key={algo.key} style={{ padding: '12px 14px', borderRadius: 9, background: '#0b0f19', border: '1px solid #1e293b' }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: algo.color, marginBottom: 8 }}>{algo.label}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 7 }}>
                  {ALL_ORDERS.map(order => {
                    const ok = algo.supports.includes(order);
                    return (
                      <span key={order} style={{
                        fontSize: 11, fontWeight: 500, padding: '2px 9px', borderRadius: 99,
                        fontFamily: "'JetBrains Mono', monospace",
                        background: ok ? `${algo.color}12` : 'rgba(255,255,255,0.03)',
                        color: ok ? algo.color : '#334155',
                        border: `1px solid ${ok ? algo.color + '25' : '#1e293b'}`,
                      }}>
                        {ok ? '✓' : '✗'} {order}
                      </span>
                    );
                  })}
                </div>
                <p style={{ fontSize: 11, color: '#475569', lineHeight: 1.5 }}>{algo.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Algorithm tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
          {ALGOS.map(a => {
            const active = selected === a.key;
            return (
              <button key={a.key} onClick={() => setSelected(a.key)}
                style={{
                  position: 'relative', padding: '7px 16px', borderRadius: 8,
                  fontSize: 13, fontWeight: active ? 600 : 400, cursor: 'pointer',
                  color:      active ? '#22d3ee' : '#94a3b8',
                  background: active ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.03)',
                  border:     active ? '1px solid rgba(34,211,238,0.25)' : '1px solid #1e293b',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; } }}
              >
                {a.label}
                {isLearned(a.key) && <span style={{ position: 'absolute', top: -3, right: -3, width: 9, height: 9, borderRadius: '50%', background: '#22c55e', border: '2px solid #0b0f19' }} />}
              </button>
            );
          })}
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 18 }} className="search-grid">
          <div style={{ borderRadius: 12, padding: 24, background: '#111827', border: '1px solid #1e293b' }}>
            <SearchingVisualizer algorithm={selected} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 6, padding: 4, borderRadius: 9, background: 'rgba(255,255,255,0.03)', border: '1px solid #1e293b' }}>
              {[['info', '📖 Info'], ['quiz', '🧠 Quiz']].map(([t, label]) => {
                const active = rightTab === t;
                return (
                  <button key={t} onClick={() => setRightTab(t)}
                    style={{ flex: 1, padding: '7px 0', borderRadius: 6, fontSize: 13, fontWeight: active ? 600 : 400, cursor: 'pointer', color: active ? '#22d3ee' : '#64748b', background: active ? 'rgba(34,211,238,0.1)' : 'transparent', border: active ? '1px solid rgba(34,211,238,0.25)' : '1px solid transparent', transition: 'all 0.15s' }}>
                    {label}
                  </button>
                );
              })}
            </div>
            {rightTab === 'info' && <AlgoInfo data={searchingAlgorithms[selected]} algoKey={selected} onMarkLearned={markLearned} isLearned={isLearned(selected)} />}
            {rightTab === 'quiz' && <QuizPanel algoKey={selected} algoName={searchingAlgorithms[selected]?.name} />}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1200px) { .search-grid { grid-template-columns: 1fr 390px !important; } }
        @media (min-width: 900px) and (max-width: 1199px) { .search-grid { grid-template-columns: 1fr 350px !important; } }
      `}</style>
    </div>
  );
}

