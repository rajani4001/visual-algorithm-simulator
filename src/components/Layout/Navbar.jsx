import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext';

const navLinks = [
  { to: '/sorting',      label: 'Sorting' },
  { to: '/searching',    label: 'Searching' },
  { to: '/graph',        label: 'Graph' },
  { to: '/tree',         label: 'Tree' },
  { to: '/dp',           label: 'DP' },
  { to: '/backtracking', label: 'Backtracking' },
  { to: '/compare',      label: 'Compare' },
];

export default function Navbar() {
  const { progress } = useProgress();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(11,15,25,0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid #1e293b',
        width: '100%',
      }}>
        {/* Full-width 3-column: logo | center nav | progress */}
        <div style={{
          width: '100%',
          padding: '0 16px',
          height: 58,
          display: 'grid',
          gridTemplateColumns: 'max-content 1fr max-content',
          alignItems: 'center',
          gap: 0,
          boxSizing: 'border-box',
        }}>

          {/* LEFT: Logo — flush to left padding */}
          <Link to="/" style={{
            textDecoration: 'none',
            display: 'flex', alignItems: 'center', gap: 10,
            paddingRight: 20,
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'linear-gradient(135deg, #22d3ee, #6366f1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 800, color: '#fff', flexShrink: 0,
            }}>A</div>
            <span style={{ fontWeight: 700, fontSize: 16, color: '#ffffff', letterSpacing: '-0.3px', whiteSpace: 'nowrap' }}>
              AlgoViz
            </span>
          </Link>

          {/* CENTER: Nav links — auto-centered in remaining space */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }} className="hide-mobile">
            {navLinks.map(link => {
              const active = location.pathname === link.to;
              return (
                <Link key={link.to} to={link.to} style={{
                  padding: '6px 13px', borderRadius: 8, fontSize: 13, fontWeight: active ? 600 : 400,
                  color: active ? '#22d3ee' : '#94a3b8',
                  background: active ? 'rgba(34,211,238,0.1)' : 'transparent',
                  border: active ? '1px solid rgba(34,211,238,0.25)' : '1px solid transparent',
                  textDecoration: 'none', transition: 'all 0.15s', whiteSpace: 'nowrap',
                }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.color = '#cbd5e1'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'transparent'; }}}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* RIGHT: Progress — flush to right padding */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20 }}>
            <Link to="/progress" style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '5px 12px', borderRadius: 8,
              background: 'rgba(255,255,255,0.04)', border: '1px solid #1e293b',
              textDecoration: 'none', transition: 'border-color 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(34,211,238,0.3)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1e293b'}
            >
              <div style={{ width: 56, height: 4, borderRadius: 2, background: '#1e293b', overflow: 'hidden' }}>
                <div style={{ height: '100%', borderRadius: 2, background: 'linear-gradient(90deg, #22d3ee, #6366f1)', width: `${progress}%`, transition: 'width 0.5s ease' }} />
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#64748b', fontWeight: 600, whiteSpace: 'nowrap' }}>
                {progress}%
              </span>
            </Link>

            {/* Hamburger */}
            <button onClick={() => setMenuOpen(o => !o)}
              className="show-mobile"
              style={{ display: 'none', width: 34, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid #1e293b', color: '#94a3b8', cursor: 'pointer', fontSize: 16, alignItems: 'center', justifyContent: 'center' }}
              aria-label="Menu">
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 58, left: 0, right: 0, zIndex: 99,
          background: 'rgba(11,15,25,0.98)', backdropFilter: 'blur(16px)',
          borderBottom: '1px solid #1e293b', padding: '10px 16px 16px',
          display: 'flex', flexDirection: 'column', gap: 2,
        }}>
          {[{ to: '/', label: 'Home' }, ...navLinks, { to: '/progress', label: 'My Progress' }].map(link => {
            const active = location.pathname === link.to;
            return (
              <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
                style={{
                  padding: '10px 14px', borderRadius: 8, fontSize: 14, fontWeight: active ? 600 : 400,
                  color: active ? '#22d3ee' : '#94a3b8',
                  background: active ? 'rgba(34,211,238,0.1)' : 'transparent',
                  textDecoration: 'none',
                }}>
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
