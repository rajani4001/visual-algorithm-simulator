export default function PageShell({
  icon, title, subtitle,
  algoList, selected, onSelect, isLearned,
  rightTab, setRightTab,
  children, rightPanel,
}) {
  return (
    <div style={{ minHeight: '100vh', background: '#0b0f19', color: '#e2e8f0' }}>

      {/* Page header */}
      <div style={{ borderBottom: '1px solid #1e293b', padding: '20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.18)', flexShrink: 0 }}>
            {icon}
          </div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>{title}</h1>
            <p style={{ color: '#475569', fontSize: 12, margin: '2px 0 0', fontFamily: "'JetBrains Mono', monospace" }}>{subtitle}</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '20px 16px' }}>

        {/* Algorithm tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
          {algoList.map(a => {
            const active  = selected === a.key;
            const learned = isLearned?.(a.key);
            return (
              <button key={a.key} onClick={() => onSelect(a.key)}
                style={{
                  position: 'relative', padding: '7px 16px', borderRadius: 8,
                  fontSize: 13, fontWeight: active ? 600 : 400, cursor: 'pointer',
                  color:      active ? '#22d3ee' : '#94a3b8',
                  background: active ? 'rgba(34,211,238,0.1)' : 'rgba(255,255,255,0.03)',
                  border:     active ? '1px solid rgba(34,211,238,0.25)' : '1px solid #1e293b',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = '#243147'; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = '#1e293b'; } }}
              >
                {a.label}
                {learned && (
                  <span style={{ position: 'absolute', top: -3, right: -3, width: 9, height: 9, borderRadius: '50%', background: '#22c55e', border: '2px solid #0b0f19' }} />
                )}
              </button>
            );
          })}
        </div>

        {/* 2-column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 18 }} className="page-grid">
          {/* Visualizer */}
          <div style={{ borderRadius: 12, padding: 24, background: '#111827', border: '1px solid #1e293b' }}>
            {children}
          </div>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Tabs */}
            <div style={{ display: 'flex', gap: 6, padding: 4, borderRadius: 9, background: 'rgba(255,255,255,0.03)', border: '1px solid #1e293b' }}>
              {[['info', '📖 Info'], ['quiz', '🧠 Quiz']].map(([t, label]) => {
                const active = rightTab === t;
                return (
                  <button key={t} onClick={() => setRightTab(t)}
                    style={{
                      flex: 1, padding: '7px 0', borderRadius: 6,
                      fontSize: 13, fontWeight: active ? 600 : 400, cursor: 'pointer',
                      color:      active ? '#22d3ee' : '#64748b',
                      background: active ? 'rgba(34,211,238,0.1)' : 'transparent',
                      border:     active ? '1px solid rgba(34,211,238,0.25)' : '1px solid transparent',
                      transition: 'all 0.15s',
                    }}>
                    {label}
                  </button>
                );
              })}
            </div>
            {rightPanel}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1200px) { .page-grid { grid-template-columns: 1fr 390px !important; } }
        @media (min-width: 900px) and (max-width: 1199px) { .page-grid { grid-template-columns: 1fr 350px !important; } }
      `}</style>
    </div>
  );
}
