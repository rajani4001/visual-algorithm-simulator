import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';

const CATEGORIES = [
  { name: 'Sorting',             icon: '⇅', color: '#22d3ee', to: '/sorting',      algos: ['bubble','selection','insertion','merge','quick','heap'],  labels: ['Bubble Sort','Selection Sort','Insertion Sort','Merge Sort','Quick Sort','Heap Sort'] },
  { name: 'Searching',           icon: '◎', color: '#818cf8', to: '/searching',    algos: ['linear','binary','jump','interpolation'],                  labels: ['Linear Search','Binary Search','Jump Search','Interpolation Search'] },
  { name: 'Graph',               icon: '⬡', color: '#a78bfa', to: '/graph',        algos: ['bfs','dfs','dijkstra'],                                    labels: ['BFS','DFS',"Dijkstra's"] },
  { name: 'Tree',                icon: '⌥', color: '#34d399', to: '/tree',         algos: ['inorder','preorder','postorder'],                          labels: ['Inorder','Preorder','Postorder'] },
  { name: 'Dynamic Programming', icon: '⊞', color: '#fbbf24', to: '/dp',           algos: ['fibonacci','knapsack','lcs'],                              labels: ['Fibonacci','0/1 Knapsack','LCS'] },
  { name: 'Backtracking',        icon: '⊛', color: '#f87171', to: '/backtracking', algos: ['nqueens','maze','sudoku'],                                 labels: ['N-Queens','Rat in a Maze','Sudoku Solver'] },
];

export default function ProgressPage() {
  const { isLearned, markLearned, unmarkLearned, progress, learned, total, quizScores } = useProgress();

  return (
    <div style={{ minHeight: '100vh', background: '#0b0f19', color: '#e2e8f0' }}>

      {/* Page header */}
      <div style={{ borderBottom: '1px solid #1e293b', padding: '20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.18)', flexShrink: 0 }}>📈</div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '-0.02em' }}>Learning Progress</h1>
            <p style={{ color: '#475569', fontSize: 12, margin: '2px 0 0', fontFamily: "'JetBrains Mono', monospace" }}>track which algorithms you've learned and quiz scores</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '20px 16px' }}>

        {/* Overall progress */}
        <div style={{ borderRadius: 12, padding: '24px 28px', marginBottom: 24, background: 'linear-gradient(135deg, rgba(34,211,238,0.07), rgba(99,102,241,0.04))', border: '1px solid rgba(34,211,238,0.18)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <p style={{ color: '#f8fafc', fontWeight: 700, fontSize: 18, margin: '0 0 5px', letterSpacing: '-0.02em' }}>Overall Progress</p>
              <p style={{ color: '#64748b', fontSize: 14, margin: 0 }}>{learned.length} of {total} algorithms learned</p>
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 36, fontWeight: 700, color: '#22d3ee', lineHeight: 1 }}>{progress}%</span>
          </div>
          <div style={{ width: '100%', borderRadius: 4, height: 8, background: 'rgba(255,255,255,0.06)' }}>
            <div style={{ height: 8, borderRadius: 4, width: `${progress}%`, background: 'linear-gradient(90deg, #22d3ee, #6366f1)', transition: 'width 0.7s ease' }} />
          </div>
          {progress === 100 && <p style={{ color: '#4ade80', fontSize: 13, marginTop: 12, fontWeight: 600 }}>🎉 You've mastered all algorithms!</p>}
          {progress === 0 && <p style={{ color: '#334155', fontSize: 12, marginTop: 12, fontFamily: "'JetBrains Mono', monospace" }}>Visit any algorithm → Watch → Click "Mark Learned" to start</p>}
        </div>

        {/* Category cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
          {CATEGORIES.map(cat => {
            const catLearned = cat.algos.filter(a => isLearned(a)).length;
            const catPct = Math.round((catLearned / cat.algos.length) * 100);
            return (
              <div key={cat.name} style={{ borderRadius: 12, padding: '20px 22px', background: '#111827', border: '1px solid #1e293b' }}>

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, background: `${cat.color}12`, color: cat.color, border: `1px solid ${cat.color}25`, flexShrink: 0 }}>
                      {cat.icon}
                    </div>
                    <div>
                      <p style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 14, margin: 0 }}>{cat.name}</p>
                      <p style={{ fontFamily: "'JetBrains Mono', monospace", color: '#475569', fontSize: 11, margin: '2px 0 0' }}>{catLearned}/{cat.algos.length} learned</p>
                    </div>
                  </div>
                  <Link to={cat.to} style={{ fontSize: 12, fontWeight: 600, color: cat.color, textDecoration: 'none', padding: '4px 12px', borderRadius: 99, background: `${cat.color}10`, border: `1px solid ${cat.color}25`, whiteSpace: 'nowrap', transition: 'all 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = `${cat.color}20`}
                    onMouseLeave={e => e.currentTarget.style.background = `${cat.color}10`}>
                    Open →
                  </Link>
                </div>

                {/* Progress bar */}
                <div style={{ width: '100%', height: 4, borderRadius: 2, background: '#1e293b', marginBottom: 16 }}>
                  <div style={{ height: 4, borderRadius: 2, width: `${catPct}%`, background: cat.color, transition: 'width 0.5s ease' }} />
                </div>

                {/* Algorithm list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {cat.algos.map((key, i) => {
                    const done = isLearned(key);
                    const quiz = quizScores[key];
                    return (
                      <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 8, background: done ? `${cat.color}06` : 'rgba(255,255,255,0.02)', border: `1px solid ${done ? cat.color + '18' : '#1e293b'}` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <button onClick={() => done ? unmarkLearned(key) : markLearned(key)}
                            title={done ? 'Click to unmark' : 'Mark as learned'}
                            style={{ width: 20, height: 20, borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, background: done ? `${cat.color}18` : 'transparent', border: `1.5px solid ${done ? cat.color : '#334155'}`, transition: 'all 0.15s' }}>
                            {done && <span style={{ fontSize: 10, fontWeight: 800, color: cat.color, lineHeight: 1 }}>✓</span>}
                          </button>
                          <span style={{ fontSize: 13, fontWeight: done ? 500 : 400, color: done ? '#e2e8f0' : '#64748b' }}>{cat.labels[i]}</span>
                        </div>
                        {quiz ? (
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 700, padding: '2px 10px', borderRadius: 99, background: quiz.score / quiz.total >= 0.75 ? 'rgba(34,197,94,0.1)' : quiz.score / quiz.total >= 0.5 ? 'rgba(251,191,36,0.1)' : 'rgba(248,113,113,0.1)', color: quiz.score / quiz.total >= 0.75 ? '#4ade80' : quiz.score / quiz.total >= 0.5 ? '#fbbf24' : '#f87171' }}>
                            {quiz.score}/{quiz.total}
                          </span>
                        ) : (
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#1e293b' }}>—</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tip */}
        <div style={{ marginTop: 24, padding: '14px 18px', borderRadius: 10, background: '#111827', border: '1px solid #1e293b' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", color: '#334155', fontSize: 12, lineHeight: 1.7 }}>
            💡 Visit any algorithm page → Watch the visualization → Click <span style={{ color: '#64748b' }}>"Mark Learned"</span> in the Info panel → Take the <span style={{ color: '#64748b' }}>Quiz</span>. Progress is saved automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

