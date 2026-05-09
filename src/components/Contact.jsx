import { useReveal } from '../hooks/usePortfolio';
import { CONTACT_LINKS } from '../data/portfolio';
import { ContactIcon } from './Icons';
import SectionLabel from './SectionLabel';

const Contact = () => {
  const ref = useReveal();

  return (
    <section id="contact" style={{ padding: '96px 0', background: 'var(--card)' }}>
      <div
        ref={ref}
        className="reveal"
        style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}
      >
        <SectionLabel text="Get In Touch" />
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 14 }}>
          Let's <span className="grad">Connect</span>
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: 44, lineHeight: 1.75, fontSize: '0.94rem', maxWidth: 500, margin: '0 auto 44px' }}>
          Actively looking for full-time or internship roles. Whether you have an opportunity,
          a project idea, or just want to say hello — my inbox is always open.
        </p>

        {/* Contact cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14, marginBottom: 36 }}>
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 16px', border: '1px solid var(--border)',
                borderRadius: 14, textDecoration: 'none', textAlign: 'left',
                background: 'var(--bg)', transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(5,255,161,0.4)';
                e.currentTarget.style.background = 'rgba(5,255,161,0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--bg)';
              }}
            >
              <div style={{ padding: 10, borderRadius: 10, background: 'rgba(5,255,161,0.1)', color: '#05ffa1', display: 'flex', flexShrink: 0 }}>
                <ContactIcon type={link.icon} size={15} />
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: '0.69rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: 3, textTransform: 'uppercase' }}>
                  {link.label}
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {link.value}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <a href="mailto:kumarvasanthan26@gmail.com" className="btn-primary" style={{ padding: '14px 40px', fontSize: '0.92rem' }}>
          Send Me a Message ✉️
        </a>
      </div>
    </section>
  );
};

export default Contact;
