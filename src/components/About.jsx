import { useReveal } from '../hooks/usePortfolio';
import SectionLabel from './SectionLabel';

const TECH_CARDS = [
  { icon: '⚡', title: 'JavaScript', sub: 'TypeScript too' },
  { icon: '⚛️', title: 'React.js', sub: 'Frontend core' },
  { icon: '🟢', title: 'Node.js', sub: 'Backend runtime' },
  { icon: '🍃', title: 'MongoDB', sub: 'NoSQL database' },
  { icon: '🐍', title: 'Python', sub: 'Flask / scripting' },
  { icon: '🔌', title: 'Socket.io', sub: 'Real-time communication' },
];

const About = () => {
  const ref = useReveal();

  return (
    <section id="about" style={{ padding: '96px 0', background: 'var(--card)' }}>
      <div
        ref={ref}
        className="reveal"
        style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}
      >
        <SectionLabel text="Who I Am" />
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 40 }}>
          About <span className="grad">Me</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 52, alignItems: 'start' }}>

          {/* Text block */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p style={{ lineHeight: 1.8, color: 'var(--muted)', fontSize: '0.94rem' }}>
              I'm <strong style={{ color: 'var(--text)' }}>Vasanthan </strong>, an MCA graduate from
              K.L.N. College of Engineering passionate about crafting full-stack web applications
              that are both performant and delightful to use.
            </p>
            <p style={{ lineHeight: 1.8, color: 'var(--muted)', fontSize: '0.94rem' }}>
              My core expertise spans the <strong style={{ color: '#05ffa1' }}>MERN stack</strong> — React.js,
              Node.js, Express.js and MongoDB — combined with TypeScript and Tailwind CSS for
              modern, scalable UIs. I also work with Python and Flask for lightweight backend services.
            </p>
            <p style={{ lineHeight: 1.8, color: 'var(--muted)', fontSize: '0.94rem' }}>
              I'm particularly excited about{' '}
              <strong style={{ color: '#00b4ff' }}>AI-integrated applications</strong>, real-time
              systems (Socket.io), and clean backend architecture. My goal is to grow into a
              professional Full Stack Developer building products that truly matter.
            </p>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
              {['Open to Work', 'MERN Stack', 'AI Enthusiast', 'Fresher'].map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '5px 14px', borderRadius: 999,
                    border: '1px solid rgba(5,255,161,0.3)',
                    color: '#05ffa1', fontSize: '0.78rem', fontWeight: 600,
                    background: 'rgba(5,255,161,0.06)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tech grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {TECH_CARDS.map((card) => (
              <div
                key={card.title}
                style={{
                  background: 'var(--bg)', border: '1px solid var(--border)',
                  borderRadius: 12, padding: '16px',
                  transition: 'border-color 0.2s, transform 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(5,255,161,0.4)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>{card.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text)' }}>{card.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 3 }}>{card.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
