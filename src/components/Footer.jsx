import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const Footer = () => (
  <footer
    style={{
      padding: '28px 24px',
      textAlign: 'center',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)',
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 14 }}>
      {[
        { href: 'https://github.com/VasanthanVK', icon: <GithubIcon size={15} /> },
        { href: 'https://linkedin.com/in/vasanthan-p', icon: <LinkedinIcon size={15} /> },
        { href: 'mailto:kumarvasanthan26@gmail.com', icon: <MailIcon size={15} /> },
      ].map((s, i) => (
        <a
          key={i}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          style={{
            padding: 8, borderRadius: 8, border: '1px solid var(--border)',
            color: 'var(--muted)', display: 'flex', textDecoration: 'none',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#05ffa1'; e.currentTarget.style.color = '#05ffa1'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}
        >
          {s.icon}
        </a>
      ))}
    </div>
    <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
      Crafted with ❤️ by{' '}
      <span className="grad" style={{ fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>
        Vasanthan 
      </span>{' '}
      · Full Stack Developer · 2026
    </p>
  </footer>
);

export default Footer;
