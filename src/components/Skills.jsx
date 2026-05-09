import { useReveal } from '../hooks/usePortfolio';
import { SKILLS, SKILL_COLORS } from '../data/portfolio';
import SectionLabel from './SectionLabel';

const Skills = () => {
  const ref = useReveal();

  return (
    <section id="skills" style={{ padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative blob */}
      <div
        className="blob"
        style={{
          width: 500, height: 500, top: '30%', left: '-180px',
          background: 'radial-gradient(circle, rgba(5,255,161,0.07), transparent 70%)',
          opacity: 0.6,
        }}
      />

      <div
        ref={ref}
        className="reveal"
        style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}
      >
        <SectionLabel text="What I Know" />
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 40 }}>
          Technical <span className="grad">Skills</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {Object.entries(SKILLS).map(([category, items]) => (
            <div
              key={category}
              style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 16, padding: '22px',
                transition: 'border-color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${SKILL_COLORS[category]}50`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              {/* Category header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div
                  style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: SKILL_COLORS[category], flexShrink: 0,
                    boxShadow: `0 0 8px ${SKILL_COLORS[category]}80`,
                  }}
                />
                <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text)' }}>
                  {category.toUpperCase()}
                </span>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {items.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency note */}
        <div
          style={{
            marginTop: 32, padding: '16px 22px', borderRadius: 12,
            border: '1px solid var(--border)', background: 'var(--card)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>💡</span>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.6 }}>
            Continuously learning and expanding my toolkit.{' '}
            <strong style={{ color: 'var(--text)' }}>MERN stack</strong> is my primary expertise,
            with growing experience in <strong style={{ color: '#a78bfa' }}>AI integrations</strong> and
            cloud deployments.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
