import { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Sparkles, ShieldCheck, Cpu } from 'lucide-react';
import { useReveal } from '../hooks/usePortfolio';

const STATS = [
  { value: '8.1', label: 'MCA & BCA CGPA' },
  { value: '02', label: 'Industry Roles' },
  { value: '41+', label: 'Tech Stack Tools' },
  { value: '2026', label: 'Open to Relocate' },
];

const PRINCIPLES = [
  {
    num: '01',
    icon: Cpu,
    title: 'Clean Architecture',
    desc: 'Modular React/Next.js frontends paired with Fastify & Express REST/GraphQL APIs.',
  },
  {
    num: '02',
    icon: ShieldCheck,
    title: 'Security & Speed',
    desc: 'JWT, OAuth, Clerk RBAC, Redis caching, RabbitMQ queues, and query optimization.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'AI & Production Ready',
    desc: 'Gemini AI workflows, Socket.IO real-time sync, Docker & GitHub Actions CI/CD.',
  },
];

const About = () => {
  const ref = useReveal();
  const [tab, setTab] = useState('profile'); // profile | stack

  return (
    <section id="about" style={{ padding: '96px 0' }}>
      <div ref={ref} className="wrap reveal">
        {/* Header */}
        <div style={{ marginBottom: 42 }}>
          <span className="mono" style={{ color: 'var(--pink)', display: 'block', marginBottom: 8 }}>
            Who I Am
          </span>
          <h2
            style={{
              fontFamily: 'var(--serif)',
              fontWeight: 400,
              fontSize: 'clamp(36px, 5vw, 60px)',
              lineHeight: 1.02,
              letterSpacing: '-0.025em',
              margin: 0,
            }}
          >
            A developer who <em className="serif-italic">architects</em> &amp; ships
          </h2>
        </div>

        {/* Balanced 2-Column Bento */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
        >
          {/* Left Card: Bio + Principles + Stats */}
          <div
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: 26,
              padding: 'clamp(20px, 3.5vw, 30px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ margin: 0, lineHeight: 1.75, color: 'var(--gray)', fontSize: 15.5 }}>
                I&apos;m <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Vasanthan P</strong>, an MCA graduate
                (2024–2026) with industry experience at{' '}
                <strong style={{ color: 'var(--ink)', fontWeight: 500 }}>NB Media Tech</strong> and{' '}
                <strong style={{ color: 'var(--ink)', fontWeight: 500 }}>Dot Com Infoway</strong>. I focus on building
                fast, reliable full-stack applications from database schema to polished UI.
              </p>

              {/* 3 Engineering Pillars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
                {PRINCIPLES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 14,
                        padding: '12px 14px',
                        borderRadius: 16,
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                      }}
                    >
                      <span
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: 'var(--pink-soft)',
                          color: 'var(--pink)',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={16} />
                      </span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 2 }}>{item.title}</div>
                        <div style={{ fontSize: 13.5, color: 'var(--gray)', lineHeight: 1.5 }}>{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom 4 Stat Tiles */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 10,
                paddingTop: 8,
              }}
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 16,
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--serif)',
                      fontSize: 28,
                      lineHeight: 1,
                      color: 'var(--pink)',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--gray)', marginTop: 6 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: Interactive Code Profile Terminal */}
          <div
            style={{
              background: '#111114',
              color: '#F5F3EE',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 26,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Terminal Chrome & Tabs */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 20px',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  background: '#17171B',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56' }} />
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F' }} />
                </div>

                <div style={{ display: 'flex', gap: 6 }}>
                  {[
                    { id: 'profile', label: 'vasanthan.ts' },
                    { id: 'stack', label: 'focus.json' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className="mono"
                      style={{
                        padding: '5px 11px',
                        borderRadius: 8,
                        border: 'none',
                        background: tab === t.id ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                        color: tab === t.id ? '#60A5FA' : '#8E8B84',
                        fontSize: 10,
                        cursor: 'pointer',
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Code Content */}
              <motion.pre
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                style={{
                  margin: 0,
                  padding: '24px 24px 20px',
                  fontFamily: 'var(--mono)',
                  fontSize: 12.5,
                  lineHeight: 1.85,
                  overflowX: 'auto',
                  color: '#E5E7EB',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {tab === 'profile' ? (
                  <>
                    <span style={{ color: '#60A5FA' }}>const</span> developer = {'{\n'}
                    {'  '}name: <span style={{ color: '#BEF264' }}>&quot;Vasanthan P&quot;</span>,{'\n'}
                    {'  '}role: <span style={{ color: '#BEF264' }}>&quot;Full Stack Developer&quot;</span>,{'\n'}
                    {'  '}education: <span style={{ color: '#BEF264' }}>&quot;MCA (2024–2026) · 8.1 CGPA&quot;</span>,{'\n'}
                    {'  '}experience: [{'\n'}
                    {'    '}<span style={{ color: '#BEF264' }}>&quot;NB Media Tech (Trainee)&quot;</span>,{'\n'}
                    {'    '}<span style={{ color: '#BEF264' }}>&quot;Dot Com Infoway (Intern)&quot;</span>{'\n'}
                    {'  '}],{'\n'}
                    {'  '}location: <span style={{ color: '#BEF264' }}>&quot;Open to Relocate&quot;</span>,{'\n'}
                    {'  '}available: <span style={{ color: '#38BDF8' }}>true</span>{'\n'}
                    {'}'};
                  </>
                ) : (
                  <>
                    {'{\n'}
                    {'  '}<span style={{ color: '#60A5FA' }}>&quot;core&quot;</span>: [<span style={{ color: '#BEF264' }}>&quot;React&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;Next.js&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;Node.js&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;Fastify&quot;</span>],{'\n'}
                    {'  '}<span style={{ color: '#60A5FA' }}>&quot;databases&quot;</span>: [<span style={{ color: '#BEF264' }}>&quot;MongoDB&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;PostgreSQL&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;Redis&quot;</span>],{'\n'}
                    {'  '}<span style={{ color: '#60A5FA' }}>&quot;messaging&quot;</span>: [<span style={{ color: '#BEF264' }}>&quot;Socket.IO&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;RabbitMQ&quot;</span>],{'\n'}
                    {'  '}<span style={{ color: '#60A5FA' }}>&quot;devops&quot;</span>: [<span style={{ color: '#BEF264' }}>&quot;Docker&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;CI/CD&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;Nginx&quot;</span>],{'\n'}
                    {'  '}<span style={{ color: '#60A5FA' }}>&quot;nextLearning&quot;</span>: [<span style={{ color: '#BEF264' }}>&quot;RAG&quot;</span>, <span style={{ color: '#BEF264' }}>&quot;LLMs&quot;</span>]{'\n'}
                    {'}'}
                  </>
                )}
              </motion.pre>
            </div>

            {/* Terminal Bottom Status Bar */}
            <div
              style={{
                padding: '14px 22px',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                background: '#17171B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#9CA3AF', fontSize: 10 }}>
                <Terminal size={13} style={{ color: '#3B82F6' }} />
                Ready for full-stack roles
              </span>
              <span
                className="mono"
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: '#BEF264',
                  color: '#141414',
                  fontSize: 10,
                  fontWeight: 600,
                }}
              >
                STATUS: ACTIVE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
