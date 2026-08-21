import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';

const categories = [
  { to: '/sorting',      title: 'Sorting',            desc: 'Bubble · Merge · Quick · Heap · Selection · Insertion', count: 6,  icon: '⇅' },
  { to: '/searching',    title: 'Searching',           desc: 'Linear · Binary · Jump · Interpolation',               count: 4,  icon: '⌕' },
  { to: '/graph',        title: 'Graph',               desc: "BFS · DFS · Dijkstra's Shortest Path",                 count: 3,  icon: '⬡' },
  { to: '/tree',         title: 'Trees',               desc: 'Inorder · Preorder · Postorder Traversal',             count: 3,  icon: '⌥' },
  { to: '/dp',           title: 'Dynamic Programming', desc: 'Fibonacci · 0/1 Knapsack · LCS',                      count: 3,  icon: '⊞' },
  { to: '/backtracking', title: 'Backtracking',        desc: 'N-Queens · Rat in a Maze · Sudoku',                   count: 3,  icon: '⊛' },
];

const stats = [
  { value: '21+', label: 'Algorithms' },
  { value: '6',   label: 'Categories' },
  { value: '4',   label: 'Languages' },
  { value: '84+', label: 'Quiz Questions' },
];

const features = [
  { icon: '▶', title: 'Live Animations',   desc: 'Watch every comparison, swap, and traversal happen in real time with color-coded states.' },
  { icon: '↔', title: 'Step Control',       desc: 'Pause at any point and step forward or backward one operation at a time.' },
  { icon: '✎', title: 'Custom Input',       desc: 'Enter your own arrays to test edge cases like already-sorted or reverse-sorted data.' },
  { icon: '⚖', title: 'Side-by-Side Compare', desc: 'Run two algorithms on the same array. Compare swaps, comparisons, and total steps.' },
  { icon: '🧠', title: 'Built-in Quizzes', desc: '10 MCQ questions per algorithm covering complexity, behavior, and use cases.' },
  { icon: '</>', title: '4 Languages',      desc: 'View clean implementations in C++, Java, Python, and JavaScript for every algorithm.' },
];

function PreviewBars() {
  const bars   = [38, 72, 48, 91, 24, 63, 82, 38, 57, 78, 29, 68];
  const colors = ['#22d3ee','#fbbf24','#22d3ee','#f87171','#22d3ee','#34d399','#22d3ee','#fbbf24','#22d3ee','#22d3ee','#34d399','#22d3ee'];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 68 }}>
      {bars.map((h, i) => (
        <div key={i} style={{
          flex: 1, height: `${h}%`,
          background: colors[i],
          borderRadius: '3px 3px 0 0',
          opacity: 0.85,
        }} />
      ))}
    </div>
  );
}

export default function HomePage() {
  const { progress, learned, total } = useProgress();

  return (
    <div style={{ background: '#0b0f19', color: '#e2e8f0', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ══ HERO ══ */}
      <section style={{ padding: '96px 24px 80px', position: 'relative', overflow: 'hidden' }}>

        {/* Subtle background accent */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: 700, height: 400, borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(34,211,238,0.06) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center', position: 'relative' }}>

          {/* Eyebrow */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28, padding: '6px 16px', borderRadius: 99, background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.2)' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22d3ee', display: 'inline-block' }} className="pulse-dot" />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#22d3ee', letterSpacing: '0.05em', fontFamily: "'JetBrains Mono', monospace" }}>
              Interactive DSA Learning Platform
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: 'clamp(38px, 6vw, 68px)', fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: 22, color: '#f8fafc' }}>
            See algorithms
            <br />
            <span style={{ color: '#ffffff' }}>actually work</span>
          </h1>

          <p style={{ color: '#94a3b8', fontSize: 18, lineHeight: 1.7, maxWidth: 520, margin: '0 auto 40px', fontWeight: 400 }}>
            21+ algorithms animated step by step — sorting, graphs, trees, DP, and backtracking.
            With quizzes, code in 4 languages, and progress tracking.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            <Link to="/sorting" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '13px 28px', borderRadius: 10, fontWeight: 700, fontSize: 15,
              color: '#0b0f19', background: '#22d3ee',
              textDecoration: 'none', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(34,211,238,0.35)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#22d3ee'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              Start Visualizing →
            </Link>
            <Link to="/compare" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '13px 28px', borderRadius: 10, fontWeight: 600, fontSize: 15,
              color: '#cbd5e1', background: 'transparent',
              border: '1px solid #1e293b', textDecoration: 'none', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.35)'; e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.background = 'rgba(34,211,238,0.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e293b'; e.currentTarget.style.color = '#cbd5e1'; e.currentTarget.style.background = 'transparent'; }}
            >
              Compare Algorithms
            </Link>
          </div>

          {/* Hero preview card */}
          <div style={{
            maxWidth: 540, margin: '0 auto',
            borderRadius: 14, overflow: 'hidden',
            background: '#111827', border: '1px solid #1e293b',
            boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,211,238,0.05)',
          }}>
            {/* Fake browser bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 16px', background: '#0b1120', borderBottom: '1px solid #1e293b' }}>
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ef4444', opacity: 0.7 }} />
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#f59e0b', opacity: 0.7 }} />
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#22c55e', opacity: 0.7 }} />
              <span style={{ marginLeft: 10, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#334155' }}>
                Bubble Sort — step 14 / 52
              </span>
              <span style={{ marginLeft: 'auto', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, padding: '2px 8px', borderRadius: 4, background: 'rgba(34,211,238,0.1)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.2)' }}>
                RUNNING
              </span>
            </div>
            <div style={{ padding: '20px 20px 16px' }}>
              <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
                  arr[3]=45 &gt; arr[4]=23 → swap
                </span>
              </div>
              <PreviewBars />
              <div style={{ display: 'flex', gap: 12, marginTop: 14, paddingTop: 12, borderTop: '1px solid #1e293b' }}>
                {[['#22d3ee','comparing'], ['#f87171','swapping'], ['#34d399','sorted'], ['#6366f1','default']].map(([c, l]) => (
                  <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#475569', fontFamily: "'JetBrains Mono', monospace" }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <div className="shimmer-line" />
      <section style={{ padding: '36px 24px' }}>
        <div style={{ maxWidth: 780, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
          {stats.map(s => (
            <div key={s.label} style={{ textAlign: 'center', padding: '16px 8px', borderRadius: 10, background: '#111827', border: '1px solid #1e293b' }}>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 26, fontWeight: 700, color: '#22d3ee', lineHeight: 1, marginBottom: 6 }}>{s.value}</p>
              <p style={{ color: '#475569', fontSize: 12 }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="shimmer-line" />

      {/* ══ PROGRESS BANNER ══ */}
      {learned.length > 0 && (
        <section style={{ padding: '40px 24px 0' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <Link to="/progress" style={{
              display: 'flex', alignItems: 'center', gap: 18,
              padding: '18px 24px', borderRadius: 12,
              background: 'linear-gradient(135deg, rgba(34,211,238,0.07), rgba(99,102,241,0.04))',
              border: '1px solid rgba(34,211,238,0.18)',
              textDecoration: 'none', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.35)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.18)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📈</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 14 }}>Continue Learning</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#22d3ee', fontWeight: 700, fontSize: 13 }}>{learned.length} / {total}</span>
                </div>
                <div style={{ width: '100%', height: 6, borderRadius: 3, background: '#1e293b' }}>
                  <div style={{ height: 6, borderRadius: 3, background: 'linear-gradient(90deg, #22d3ee, #6366f1)', width: `${progress}%`, transition: 'width 0.7s ease' }} />
                </div>
              </div>
              <span style={{ color: '#334155', fontSize: 20 }}>→</span>
            </Link>
          </div>
        </section>
      )}

      {/* ══ CATEGORIES ══ */}
      <section style={{ padding: '72px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ marginBottom: 48, textAlign: 'center' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#22d3ee', marginBottom: 14 }}>Explore</p>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.02em', marginBottom: 14 }}>
              6 Algorithm Categories
            </h2>
            <p style={{ color: '#64748b', fontSize: 15, maxWidth: 440, margin: '0 auto' }}>
              From basic sorting to shortest path — every algorithm visualized clearly.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14 }}>
            {categories.map(cat => (
              <Link key={cat.to} to={cat.to} style={{
                display: 'block', padding: '24px 26px', borderRadius: 12,
                background: '#111827', border: '1px solid #1e293b',
                textDecoration: 'none', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.3)'; e.currentTarget.style.background = '#141d2f'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e293b'; e.currentTarget.style.background = '#111827'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, background: 'rgba(34,211,238,0.08)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.18)' }}>
                    {cat.icon}
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99, background: 'rgba(34,211,238,0.08)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.18)' }}>
                    {cat.count} algos
                  </span>
                </div>
                <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{cat.title}</h3>
                <p style={{ color: '#475569', fontSize: 13, lineHeight: 1.6, marginBottom: 18 }}>{cat.desc}</p>
                <span style={{ color: '#22d3ee', fontSize: 13, fontWeight: 600 }}>Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section style={{ borderTop: '1px solid #1e293b', padding: '72px 24px', background: 'rgba(255,255,255,0.01)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ marginBottom: 48, textAlign: 'center' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#22d3ee', marginBottom: 14 }}>Features</p>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.02em' }}>
              Everything in one place
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14 }}>
            {features.map(f => (
              <div key={f.title} style={{ padding: '22px 24px', borderRadius: 12, background: '#111827', border: '1px solid #1e293b' }}>
                <div style={{ width: 38, height: 38, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, background: 'rgba(34,211,238,0.08)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.15)', marginBottom: 14 }}>
                  {f.icon}
                </div>
                <h3 style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section style={{ borderTop: '1px solid #1e293b', padding: '72px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ marginBottom: 48, textAlign: 'center' }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#22d3ee', marginBottom: 14 }}>Workflow</p>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.02em' }}>
              Three steps to mastery
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
            {[
              { n: '01', title: 'Pick an Algorithm', desc: 'Choose from 21+ algorithms across 6 categories. Each has a dedicated visualization page.' },
              { n: '02', title: 'Watch & Understand', desc: 'See live animations with plain-text explanations for every step. Use step mode for full control.' },
              { n: '03', title: 'Test & Track', desc: 'Take the 10-question quiz, mark it learned, and track your progress on the Progress page.' },
            ].map((step) => (
              <div key={step.n} style={{ padding: '24px', borderRadius: 12, background: '#111827', border: '1px solid #1e293b', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.5), transparent)' }} />
                <div style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 18, fontWeight: 700, background: 'rgba(34,211,238,0.08)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.2)', margin: '0 auto 16px' }}>
                  {step.n}
                </div>
                <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{step.title}</h3>
                <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ padding: '72px 24px' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', padding: '56px 40px', borderRadius: 16, background: 'linear-gradient(135deg, rgba(34,211,238,0.08), rgba(99,102,241,0.05))', border: '1px solid rgba(34,211,238,0.18)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(34,211,238,0.05) 0%, transparent 60%)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative' }}>
            <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 700, color: '#f8fafc', marginBottom: 14, letterSpacing: '-0.02em' }}>
              Ready to start learning?
            </h2>
            <p style={{ color: '#94a3b8', fontSize: 15, marginBottom: 32, lineHeight: 1.6, maxWidth: 380, margin: '0 auto 32px' }}>
              Begin with Bubble Sort and work up to Dijkstra's. Every algorithm explained visually.
            </p>
            <Link to="/sorting" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '14px 32px', borderRadius: 10, fontWeight: 700, fontSize: 15,
              color: '#0b0f19', background: '#22d3ee', textDecoration: 'none',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(34,211,238,0.35)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#22d3ee'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              Start for Free →
            </Link>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ borderTop: '1px solid #1e293b', padding: '28px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: 'linear-gradient(135deg, #22d3ee, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0b0f19', fontWeight: 800, fontSize: 12 }}>A</div>
            <span style={{ fontWeight: 700, fontSize: 14, color: '#f1f5f9' }}>Algo<span style={{ color: '#22d3ee' }}>Viz</span></span>
          </div>
          <p style={{ color: '#334155', fontSize: 12 }}>Built with React · Vite</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {[['/sorting', 'Algorithms'], ['/compare', 'Compare'], ['/progress', 'Progress']].map(([to, label]) => (
              <Link key={to} to={to} style={{ color: '#334155', fontSize: 12, textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#64748b'}
                onMouseLeave={e => e.currentTarget.style.color = '#334155'}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}
