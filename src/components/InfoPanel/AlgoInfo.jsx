import { useState } from 'react';

const LANGS = ['cpp', 'java', 'python', 'javascript'];
const LANG_LABELS = { cpp: 'C++', java: 'Java', python: 'Python', javascript: 'JS' };

// ── Uniform active color for every button: cyan ──
const ACTIVE_BG     = 'rgba(34,211,238,0.1)';
const ACTIVE_BORDER = '1px solid rgba(34,211,238,0.3)';
const ACTIVE_COLOR  = '#22d3ee';
const IDLE_BG       = 'rgba(255,255,255,0.04)';
const IDLE_BORDER   = '1px solid rgba(255,255,255,0.08)';
const IDLE_COLOR    = '#64748b';

export default function AlgoInfo({ data, algoKey, onMarkLearned, isLearned }) {
  const [tab,  setTab]  = useState('info');
  const [lang, setLang] = useState('cpp');

  if (!data) return null;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 14,
      background: '#0d1422', border: '1px solid #1e293b',
      borderRadius: 12, padding: '18px 20px',
    }}>

      {/* ── Tab bar: Info / Pseudocode / Code ── */}
      <div style={{ display: 'flex', gap: 6, padding: 4, borderRadius: 9, background: 'rgba(255,255,255,0.03)', border: '1px solid #1e293b' }}>
        {[['info', '📖 Info'], ['pseudocode', '📝 Pseudocode'], ['code', '💻 Code']].map(([t, label]) => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: '7px 0', borderRadius: 6,
            fontSize: 12, fontWeight: tab === t ? 600 : 400, cursor: 'pointer',
            color:      tab === t ? ACTIVE_COLOR : IDLE_COLOR,
            background: tab === t ? ACTIVE_BG    : 'transparent',
            border:     tab === t ? ACTIVE_BORDER : '1px solid transparent',
            transition: 'all 0.15s',
          }}>
            {label}
          </button>
        ))}
      </div>

      {/* ══ INFO TAB ══ */}
      {tab === 'info' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Title row — left + Mark Learned right */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 16, lineHeight: 1.3, margin: 0 }}>
              {data.name}
            </h3>
            {algoKey && onMarkLearned && (
              <button
                onClick={() => onMarkLearned(algoKey)}
                style={{
                  flexShrink: 0,
                  padding: '6px 14px', borderRadius: 8,
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  color:      isLearned ? '#4ade80' : IDLE_COLOR,
                  background: isLearned ? 'rgba(34,197,94,0.1)' : IDLE_BG,
                  border:     isLearned ? '1px solid rgba(34,197,94,0.3)' : IDLE_BORDER,
                  transition: 'all 0.15s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (!isLearned) { e.currentTarget.style.color = '#cbd5e1'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; }}}
                onMouseLeave={e => { if (!isLearned) { e.currentTarget.style.color = IDLE_COLOR; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}}
              >
                {isLearned ? '✓ Learned' : 'Mark Learned'}
              </button>
            )}
          </div>

          {/* Description */}
          <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7, margin: 0 }}>
            {data.description}
          </p>

          {/* ── Complexity table ── */}
          <div style={{ borderRadius: 10, border: '1px solid #1e293b', overflow: 'hidden' }}>

            {/* Header row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '8px 14px', background: '#111827', borderBottom: '1px solid #1e293b' }}>
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569' }}>
                Time Complexity
              </span>
              <span />
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#475569', textAlign: 'right' }}>
                Space
              </span>
            </div>

            {/* Best row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '9px 14px', borderBottom: '1px solid #1e293b', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>Best</span>
              <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#4ade80' }}>
                {data.timeComplexity.best}
              </span>
              <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#60a5fa', textAlign: 'right' }}>
                {data.spaceComplexity}
              </span>
            </div>

            {/* Average row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '9px 14px', borderBottom: '1px solid #1e293b', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>Average</span>
              <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#fbbf24' }}>
                {data.timeComplexity.average}
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textAlign: 'right', letterSpacing: '0.05em' }}>
                STABLE
              </span>
            </div>

            {/* Worst row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '9px 14px', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>Worst</span>
              <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: '#f87171' }}>
                {data.timeComplexity.worst}
              </span>
              <span style={{
                fontSize: 12, fontWeight: 700, textAlign: 'right',
                color: data.stable ? '#4ade80' : '#f87171',
              }}>
                {data.stable ? '✓ Yes' : '✗ No'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ══ PSEUDOCODE TAB ══ */}
      {tab === 'pseudocode' && (
        <div style={{
          borderRadius: 10, padding: '16px',
          background: 'rgba(0,0,0,0.3)', border: '1px solid #1e293b',
          overflowX: 'auto',
        }}>
          <pre style={{ color: '#86efac', fontSize: 12, fontFamily: "'JetBrains Mono', monospace", whiteSpace: 'pre-wrap', lineHeight: 1.7, margin: 0 }}>
            {data.pseudocode}
          </pre>
        </div>
      )}

      {/* ══ CODE TAB ══ */}
      {tab === 'code' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>

          {/* Language selector — all same cyan active color */}
          <div style={{ display: 'flex', gap: 6 }}>
            {LANGS.map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                flex: 1, padding: '7px 0', borderRadius: 7,
                fontSize: 12, fontWeight: lang === l ? 700 : 400, cursor: 'pointer',
                color:      lang === l ? ACTIVE_COLOR : IDLE_COLOR,
                background: lang === l ? ACTIVE_BG    : IDLE_BG,
                border:     lang === l ? ACTIVE_BORDER : IDLE_BORDER,
                transition: 'all 0.15s',
              }}>
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>

          {/* Code block */}
          <div style={{
            borderRadius: 10, padding: '16px',
            background: 'rgba(0,0,0,0.35)', border: '1px solid #1e293b',
            overflowX: 'auto', maxHeight: 380,
          }}>
            <pre style={{
              fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
              whiteSpace: 'pre-wrap', lineHeight: 1.7, margin: 0,
              color: '#e2e8f0',
            }}>
              {data.code?.[lang] || '// Not available'}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
