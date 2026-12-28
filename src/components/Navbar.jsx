import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Sun, Moon, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';
import { useScrolled } from '../hooks/usePortfolio';

const Navbar = ({ dark, onToggle }) => {

    const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledSection, setScrolledSection] = useState('Work');
  const activeSection = location.pathname === '/resume' ? 'Resume' : scrolledSection;
  const scrolled = useScrolled(36);


  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    if (location.pathname === '/resume') return;

    const targets = NAV_LINKS.filter((l) => l.href).map((l) => ({
      label: l.label,
      el: document.querySelector(l.href),
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = targets.find((t) => t.el === entry.target);
            if (match) setScrolledSection(match.label);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    targets.forEach((t) => t.el && observer.observe(t.el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (e, link) => {
    setMobileOpen(false);
    if (link.href) setScrolledSection(link.label);
    if (link.href && location.pathname !== '/') {
      e.preventDefault();
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(link.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      {/* Top Scroll Progress Line */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          height: 2.5,
          background: 'linear-gradient(90deg, var(--pink), #06B6D4)',
        }}
      />

      <nav
        aria-label="Main"
        className="wrap"
        style={{
          paddingTop: scrolled ? 10 : 16,
          transition: 'padding 0.3s var(--ease)',
          pointerEvents: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '8px 10px 8px 14px',
            borderRadius: 18,
            background: scrolled
              ? 'color-mix(in srgb, var(--surface) 88%, transparent)'
              : 'color-mix(in srgb, var(--surface) 72%, transparent)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--line)',
            boxShadow: scrolled ? '0 14px 36px rgba(0, 0, 0, 0.08)' : '0 4px 16px rgba(0, 0, 0, 0.03)',
            transition: 'all 0.3s var(--ease)',
          }}
        >
          {/* Left: Monogram + Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a
              href="/#top"
              onClick={(e) => handleNavClick(e, { label: 'Work', href: '#top' })}
              aria-label="Vasanthan P, back to top"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: 'var(--ink)',
                  color: 'var(--bg)',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: 'var(--mono)',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                VP
              </span>
              <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.02em' }}>
                Vasanthan<span style={{ color: 'var(--pink)' }}>.</span>
              </span>
            </a>

            <span
              className="hidden lg:inline-flex mono"
              style={{
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'var(--bg)',
                border: '1px solid var(--line)',
                fontSize: 9.5,
                color: 'var(--gray)',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--green)',
                }}
              />
              Open to work
            </span>
          </div>

          {/* Center: Numbered Links with Sliding Active Pill */}
          <div
            className="hidden md:flex"
            style={{
              alignItems: 'center',
              gap: 2,
              padding: 3,
              borderRadius: 12,
              background: 'var(--bg)',
              border: '1px solid var(--line)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.label;
              const content = (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 9,
                        background: 'var(--surface)',
                        border: '1px solid var(--line)',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  
                  <span>{link.label}</span>
                </>
              );

              const sharedStyle = {
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 12px',
                borderRadius: 9,
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--ink)' : 'var(--gray)',
                zIndex: 1,
                transition: 'color 0.2s',
              };

              return link.to ? (
                <Link key={link.label} to={link.to} onClick={(e) => handleNavClick(e, link)} style={sharedStyle}>
                  {content}
                </Link>
              ) : (
                <a key={link.label} href={link.href} onClick={(e) => handleNavClick(e, link)} style={sharedStyle}>
                  {content}
                </a>
              );
            })}
          </div>

          {/* Right: Theme + Hire Me */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              onClick={onToggle}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              style={{
                width: 36,
                height: 36,
                borderRadius: 11,
                border: '1px solid var(--line)',
                background: 'var(--bg)',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                color: 'var(--ink)',
              }}
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href="mailto:kumarvasanthan26@gmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 16px',
                borderRadius: 11,
                background: 'var(--pink)',
                color: '#fff',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: 500,
                transition: 'transform 0.2s, opacity 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Hire Me <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden" style={{ alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              onClick={onToggle}
              aria-label="Toggle theme"
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                border: '1px solid var(--line)',
                background: 'var(--bg)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                border: '1px solid var(--line)',
                background: 'var(--bg)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden"
            style={{
              marginTop: 8,
              padding: 18,
              borderRadius: 18,
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
            }}
          >
            {NAV_LINKS.map((link, idx) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={(e) => handleNavClick(e, link)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    textDecoration: 'none',
                    fontSize: 15,
                    fontWeight: 500,
                    padding: '4px 0',
                  }}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    textDecoration: 'none',
                    fontSize: 15,
                    fontWeight: 500,
                    padding: '4px 0',
                  }}
                >
                  {link.label}
                </a>
              )
            )}
            <a
              href="mailto:kumarvasanthan26@gmail.com"
              style={{
                marginTop: 4,
                textAlign: 'center',
                padding: '10px 18px',
                borderRadius: 12,
                background: 'var(--pink)',
                color: '#fff',
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              Hire Me
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
