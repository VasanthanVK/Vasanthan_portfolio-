import { useReveal } from '../hooks/usePortfolio';
import SectionLabel from './SectionLabel';

const TECH_CARDS = [
  { icon: '▲', title: 'Next.js', sub: 'React framework' },
  { icon: '⚛️', title: 'React.js', sub: 'Frontend core' },
  { icon: '⚡', title: 'JavaScript', sub: 'TypeScript too' },
  { icon: '🟢', title: 'Node.js', sub: 'Backend runtime' },
  { icon: '🍃', title: 'MongoDB', sub: 'NoSQL database' },
  { icon: '🐍', title: 'Python', sub: 'Flask / scripting' },
  { icon: '🔌', title: 'Socket.io', sub: 'Real-time communication' },
  { icon: '🧪', title: 'Flask', sub: 'Python Framework' },
  { icon: '🐘', title: 'Supabase', sub: 'Backend as a Service' }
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
              modern, scalable UIs.
            </p>
            
            <ul style={{ 
              listStyle: 'none', padding: '10px 0', margin: 0, 
              display: 'flex', flexDirection: 'column', gap: '14px' 
            }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <span style={{ color: '#05ffa1', fontSize: '1.2rem', lineHeight: '1.2' }}>✦</span>
                <span style={{ fontSize: '0.94rem', color: 'var(--muted)', lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--text)' }}>Full-Stack Architecture:</strong> Building scalable MERN apps with clean backend architecture.
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <span style={{ color: '#00b4ff', fontSize: '1.2rem', lineHeight: '1.2' }}>✦</span>
                <span style={{ fontSize: '0.94rem', color: 'var(--muted)', lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--text)' }}>AI Integrations:</strong> Leveraging Google Gemini API to build intelligent, dynamic applications.
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <span style={{ color: '#a78bfa', fontSize: '1.2rem', lineHeight: '1.2' }}>✦</span>
                <span style={{ fontSize: '0.94rem', color: 'var(--muted)', lineHeight: '1.6' }}>
                  <strong style={{ color: 'var(--text)' }}>Real-Time Systems:</strong> Implementing seamless WebSockets via Socket.io for instant data delivery.
                </span>
              </li>
            </ul>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
              {['Open to Work', 'MERN Stack', 'AI Enthusiast', 'Fresher'].map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '6px 16px', borderRadius: 999,
                    border: '1px solid rgba(5,255,161,0.3)',
                    color: '#05ffa1', fontSize: '0.8rem', fontWeight: 600,
                    background: 'linear-gradient(90deg, rgba(5,255,161,0.1) 0%, rgba(5,255,161,0.02) 100%)',
                    boxShadow: '0 0 10px rgba(5,255,161,0.05)'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tech grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {TECH_CARDS.map((card) => (
              <div
                key={card.title}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)', 
                  border: '1px solid rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 16, padding: '20px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(5,255,161,0.5)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(5,255,161,0.2)';
                  e.currentTarget.style.background = 'rgba(5,255,161,0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                }}
              >
                <div style={{ fontSize: '1.8rem', marginBottom: 12 }}>{card.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{card.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 4 }}>{card.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
