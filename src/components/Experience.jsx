import { useReveal } from '../hooks/usePortfolio';
import { TIMELINE } from '../data/portfolio';
import SectionLabel from './SectionLabel';

const TimelineCard = ({ item, isLast }) => (
  <div style={{ display: 'flex', gap: 20 }}>
    {/* Line + dot */}
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 20, flexShrink: 0 }}>
      <div className="tl-dot" />
      {!isLast && <div className="tl-line" />}
    </div>

    {/* Card */}
    <div
      style={{
        flex: 1, background: 'var(--bg)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '18px 20px', marginBottom: 20,
        transition: 'border-color 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(5,255,161,0.3)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
            <h3 style={{ fontWeight: 700, fontSize: '0.93rem', color: 'var(--text)' }}>{item.role}</h3>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#05ffa1', fontWeight: 600 }}>{item.org}</p>
        </div>
        <span
          style={{
            padding: '4px 12px', borderRadius: 999,
            border: '1px solid var(--border)', color: 'var(--muted)',
            fontSize: '0.74rem', fontWeight: 500, height: 'fit-content', whiteSpace: 'nowrap',
          }}
        >
          {item.period}
        </span>
      </div>

      <ul style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {item.points.map((point, i) => (
          <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.6 }}>
            <span style={{ color: '#05ffa1', marginTop: 1, flexShrink: 0, fontWeight: 700 }}>›</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Experience = () => {
  const ref = useReveal();

  return (
    <section id="experience" style={{ padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      <div
        className="blob"
        style={{
          width: 450, height: 450, top: '20%', right: '-140px',
          background: 'radial-gradient(circle, rgba(0,180,255,0.07), transparent 70%)',
        }}
      />

      <div
        ref={ref}
        className="reveal"
        style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}
      >
        <SectionLabel text="My Journey" />
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 40 }}>
          Experience &amp; <span className="grad">Education</span>
        </h2>

        <div>
          {TIMELINE.map((item, index) => (
            <TimelineCard
              key={index}
              item={item}
              isLast={index === TIMELINE.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
