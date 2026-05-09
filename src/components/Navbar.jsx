import { useState } from 'react';
import { NAV_LINKS } from '../data/portfolio';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from './Icons';
import { useScrolled } from '../hooks/usePortfolio';

const Navbar = ({ dark, onToggle }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(50);

  return (
    <nav
      className="nav-glass"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transition: 'padding 0.3s',
        padding: scrolled ? '10px 0' : '14px 0',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#hero" style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.2rem', fontWeight: 800, textDecoration: 'none' }}>
          Vasanthan P
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hidden md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
              {link}
            </a>
          ))}
          <button
            onClick={onToggle}
            style={{
              padding: '6px 10px', borderRadius: 8,
              border: '1px solid var(--border)', background: 'transparent',
              color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center',
              transition: 'color 0.2s, border-color 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--g1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            {dark ? <SunIcon size={15} /> : <MoonIcon size={15} />}
          </button>
          <a href="mailto:kumarvasanthan26@gmail.com" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.83rem' }}>
            Hire Me
          </a>
        </div>

        {/* Mobile controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} className="flex md:hidden">
          <button onClick={onToggle} style={{ padding: 6, border: '1px solid var(--border)', borderRadius: 8, background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}>
            {dark ? <SunIcon size={15} /> : <MoonIcon size={15} />}
          </button>
          <button onClick={() => setMobileOpen((o) => !o)} style={{ padding: 6, border: '1px solid var(--border)', borderRadius: 8, background: 'transparent', color: 'var(--text)', cursor: 'pointer' }}>
            {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileOpen(false)}
              style={{ textDecoration: 'none', color: 'var(--text)', fontSize: '0.9rem', fontWeight: 500 }}>
              {link}
            </a>
          ))}
          <a href="mailto:kumarvasanthan26@gmail.com" className="btn-primary" style={{ justifyContent: 'center', padding: '10px', fontSize: '0.85rem' }}>
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
