import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { useReveal } from '../hooks/usePortfolio';

const Contact = () => {
  const ref = useReveal();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('kumarvasanthan26@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="contact" style={{ padding: '104px 0 88px' }}>
      <div
        ref={ref}
        className="wrap reveal"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 820,
        }}
      >
        {/* Availability Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '9px 20px',
            borderRadius: 999,
            border: '1px solid color-mix(in srgb, var(--pink) 45%, var(--line))',
            background: 'var(--surface)',
            fontSize: 13.5,
            color: 'var(--gray)',
            marginBottom: 36,
          }}
        >
          <span
            className="animate-pulse-ring"
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--green)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span>Open to full-time roles, freelance projects and great conversations.</span>
        </div>

        {/* Giant Headline */}
        <h2
          style={{
            fontFamily: 'var(--sans)',
            fontWeight: 600,
            fontSize: 'clamp(42px, 6.8vw, 84px)',
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            margin: '0 0 40px',
          }}
        >
          Let&apos;s build something
          <br />
          <em
            style={{
              fontFamily: 'var(--serif)',
              fontStyle: 'italic',
              fontWeight: 400,
              background: 'linear-gradient(135deg, var(--pink), #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              paddingRight: 6,
            }}
          >
            scalable
          </em>{' '}
          together
        </h2>

        {/* Email Copy Pill + Let's talk Button */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            marginBottom: 44,
          }}
        >
          <button
            type="button"
            onClick={copyEmail}
            data-cursor={copied ? 'Copied' : 'Copy'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 18px',
              borderRadius: 999,
              border: '1px solid var(--line)',
              background: 'var(--surface-alt)',
              color: 'var(--ink)',
              fontSize: 'clamp(13px, 3.4vw, 15px)',
              fontWeight: 500,
              maxWidth: '100%',
              cursor: 'pointer',
              transition: 'border-color 0.2s, transform 0.2s',
            }}
          >
            <span>kumarvasanthan26@gmail.com</span>
            {copied ? (
              <Check size={16} style={{ color: 'var(--green)' }} />
            ) : (
              <Copy size={16} style={{ color: 'var(--gray)' }} />
            )}
          </button>

          <a
            href="mailto:kumarvasanthan26@gmail.com"
            data-cursor="Mail"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              padding: '13px 26px',
              borderRadius: 999,
              background: 'var(--ink)',
              color: 'var(--bg)',
              textDecoration: 'none',
              fontSize: 15,
              fontWeight: 500,
              transition: 'background 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--pink)';
              e.currentTarget.style.color = '#fff';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--ink)';
              e.currentTarget.style.color = 'var(--bg)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Mail size={16} /> Let&apos;s talk
          </a>
        </div>

        {/* Social Icons */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <span className="mono" style={{ color: 'var(--gray)', letterSpacing: '0.16em', fontSize: 10 }}>
            ALSO FIND ME ON
          </span>
          <div style={{ display: 'flex', gap: 12 }}>
            {[
              { href: 'https://linkedin.com/in/vasanthan-p', label: 'LinkedIn', icon: <LinkedinIcon size={17} /> },
              { href: 'https://github.com/VasanthanVK', label: 'GitHub', icon: <GithubIcon size={17} /> },
              { href: 'mailto:kumarvasanthan26@gmail.com', label: 'Email', icon: <Mail size={17} /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={s.label}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: 'var(--surface-alt)',
                  display: 'grid',
                  placeItems: 'center',
                  textDecoration: 'none',
                  color: 'var(--ink)',
                  transition: 'background 0.2s, color 0.2s, transform 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--ink)';
                  e.currentTarget.style.color = 'var(--bg)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--surface-alt)';
                  e.currentTarget.style.color = 'var(--ink)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
