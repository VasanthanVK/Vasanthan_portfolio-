import { useTyping } from '../hooks/usePortfolio';
import { TYPING_ROLES } from '../data/portfolio';
import { GithubIcon, LinkedinIcon, MailIcon, DownloadIcon } from './Icons';

const Hero = () => {
  const typed = useTyping(TYPING_ROLES);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Mesh blobs */}
      <div
        className="blob"
        style={{ width: 500, height: 500, top: -120, left: -150, background: 'radial-gradient(circle, rgba(5,255,161,0.09), transparent 70%)' }}
      />
      <div
        className="blob"
        style={{ width: 400, height: 400, bottom: -100, right: -100, background: 'radial-gradient(circle, rgba(0,180,255,0.08), transparent 70%)' }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '110px 24px 60px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 48 }}>

          {/* ── Left: Text ── */}
          <div style={{ flex: '1 1 340px', display: 'flex', flexDirection: 'column', gap: 22 }}>

            {/* Badge */}
            <div className="a1" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, border: '1px solid rgba(5,255,161,0.25)', background: 'rgba(5,255,161,0.05)', width: 'fit-content' }}>
              <span className="animate-pulse-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#05ffa1', display: 'inline-block' }} />
              <span style={{ fontSize: '0.78rem', color: '#05ffa1', fontWeight: 600 }}>Open to Opportunities</span>
            </div>

            {/* Name */}
            <div className="a2">
              <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', fontWeight: 800, lineHeight: 1.08, color: 'var(--text)' }}>
                Vasanthan P<br />
              </h1>
            </div>

            {/* Typing */}
            <div className="a3" style={{ fontSize: 'clamp(1rem, 2.4vw, 1.35rem)', fontWeight: 500, minHeight: 36, color: 'var(--muted)' }}>
              <span style={{ color: 'var(--text)' }}>{typed}</span>
              <span className="animate-cursor" style={{ color: '#05ffa1', fontWeight: 300 }}>|</span>
            </div>

            {/* Tagline */}
            <p className="a4" style={{ maxWidth: 480, lineHeight: 1.75, color: 'var(--muted)', fontSize: '0.95rem' }}>
              Passionate about building <strong style={{ color: 'var(--text)' }}>scalable web applications</strong> and solving
              real-world problems. MCA graduate skilled in MERN stack, AI integrations &amp; real-time systems.
            </p>

            {/* CTA buttons */}
            <div className="a5" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href="#contact" className="btn-primary">Get In Touch</a>
              <a href="https://drive.google.com/file/d/1er2skMaP8Oum9Z4xtRiMzSzgWqGWX6i6/view?usp=drive_link" className="btn-outline">
                <DownloadIcon size={15} /> Download CV
              </a>
            </div>

            {/* Social links */}
            <div className="a5" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
              {[
                { href: 'https://github.com/VasanthanVK', icon: <GithubIcon />, label: 'GitHub' },
                { href: 'https://linkedin.com/in/vasanthan-p', icon: <LinkedinIcon />, label: 'LinkedIn' },
                { href: 'mailto:kumarvasanthan26@gmail.com', icon: <MailIcon />, label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '7px 14px', borderRadius: 8,
                    border: '1px solid var(--border)', textDecoration: 'none',
                    color: 'var(--muted)', fontSize: '0.8rem', transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#05ffa1'; e.currentTarget.style.color = '#05ffa1'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}
                >
                  {s.icon} {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: Avatar ── */}
          <div className="animate-float" style={{ display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
            <div style={{ position: 'relative', width: 260, height: 260 }}>
              {/* Spinning gradient ring */}
              <div
                className="animate-spin-slow"
                style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  padding: 3,
                  background: 'conic-gradient(from 0deg, #05ffa1, #00b4ff, #a78bfa, #05ffa1)',
                }}
              >
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--bg)' }} />
              </div>

              {/* Avatar photo */}
              <div
                style={{
                  position: 'absolute', inset: 6, borderRadius: '50%', overflow: 'hidden',
                  background: 'linear-gradient(135deg, #0d2234, #071828)',
                }}
              >
                <img
                  src="/vasanth photo.jpeg"
                  alt="Vasanthan P"
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top',
                  }}
                />
              </div>

              {/* Badge */}
              <div
                className="animate-glow"
                style={{
                  position: 'absolute', bottom: -4, right: -10,
                  background: 'var(--card)', border: '1px solid rgba(5,255,161,0.3)',
                  borderRadius: 10, padding: '5px 13px',
                  fontSize: '0.72rem', fontWeight: 700, color: '#05ffa1',
                }}
              >
                MCA Graduate
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats Bar ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 64 }}>
          {[['MERN', 'Core Stack'], ['8.1', 'CGPA'], ['2+', 'Projects Built'], ['2026', 'Grad Year'], ['Open', 'To Work']].map(([val, label]) => (
            <div
              key={label}
              style={{
                flex: '1 1 100px', minWidth: 100,
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 14, padding: '14px 20px', textAlign: 'center',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(5,255,161,0.35)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <div className="grad" style={{ fontSize: '1.5rem', fontWeight: 800 }}>{val}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 3 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
