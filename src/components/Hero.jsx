import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import Lanyard from './Lanyard';
import { useTyping } from '../hooks/usePortfolio';
import { TYPING_ROLES } from '../data/portfolio';

const Hero = () => {
  const typed = useTyping(TYPING_ROLES);

  return (
    <header
      id="top"
      className="wrap grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-12 pt-28 pb-12 lg:pt-32 lg:pb-16"
      style={{
        position: 'relative',
        minHeight: 'max(680px, 100vh)',
      }}
    >
      {/* Left Copy */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ display: 'flex', flexDirection: 'column', gap: 24, zIndex: 2 }}
      >
  

        {/* Editorial Headline */}
        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontWeight: 400,
            fontSize: 'clamp(54px, 7.5vw, 112px)',
            lineHeight: 0.94,
            letterSpacing: '-0.035em',
            margin: 0,
          }}
        >
          Hi, I&apos;m Vasanthan
          <span
            className="animate-spin-slow"
            aria-hidden="true"
            style={{
              display: 'inline-block',
              color: 'var(--pink)',
              fontFamily: 'var(--sans)',
              fontSize: '0.45em',
              verticalAlign: '0.85em',
              marginLeft: '0.08em',
            }}
          >
            ✦
          </span>
          <br />
          I build <em className="serif-italic">&amp; ship!</em>
        </h1>

        {/* Typing Role + Intro */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 540 }}>
          <div style={{ fontSize: 'clamp(17px, 2vw, 21px)', fontWeight: 500, minHeight: 30 }}>
            <span style={{ color: 'var(--ink)' }}>{typed}</span>
            <span className="animate-cursor-blink" style={{ color: 'var(--pink)', marginLeft: 2 }}>
              |
            </span>
          </div>
          <p style={{ margin: 0, fontWeight: 300, fontSize: 'clamp(16px, 1.5vw, 19px)', lineHeight: 1.55, color: 'var(--gray)' }}>
            MCA graduate &amp; Full Stack Developer building scalable apps with{' '}
            <strong style={{ color: 'var(--ink)', fontWeight: 500 }}>React, Next.js, TypeScript</strong>,{' '}
            <strong style={{ color: 'var(--ink)', fontWeight: 500 }}>Node.js / Fastify</strong>, Docker &amp; AI.
          </p>
        </div>

        {/* Direct reach + Socials */}
        <div
          style={{
            marginTop: 14,
            paddingTop: 20,
            borderTop: '1px solid var(--line)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
            maxWidth: 560,
          }}
        >
          <div>
            <small style={{ display: 'block', color: 'var(--gray)', fontSize: 13, marginBottom: 2 }}>
              Say hi to me at
            </small>
            <a
              href="mailto:kumarvasanthan26@gmail.com"
              style={{
                fontSize: 'clamp(16px, 2vw, 19px)',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--pink)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink)')}
            >
              kumarvasanthan26@gmail.com
            </a>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { href: 'https://github.com/VasanthanVK', label: 'GitHub', icon: <GithubIcon size={19} /> },
              { href: 'https://linkedin.com/in/vasanthan-p', label: 'LinkedIn', icon: <LinkedinIcon size={19} /> },
              { href: 'mailto:kumarvasanthan26@gmail.com', label: 'Email', icon: <Mail size={19} /> },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === 'Email' ? undefined : '_blank'}
                rel={item.label === 'Email' ? undefined : 'noreferrer'}
                aria-label={item.label}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  display: 'grid',
                  placeItems: 'center',
                  textDecoration: 'none',
                  transition: 'background 0.2s, color 0.2s, transform 0.25s var(--ease)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--ink)';
                  e.currentTarget.style.color = 'var(--bg)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--surface)';
                  e.currentTarget.style.color = 'var(--ink)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right: Swinging Pendulum Lanyard ID Badge */}
      <Lanyard />
    </header>
  );
};

export default Hero;
