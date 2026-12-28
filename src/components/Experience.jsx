import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/usePortfolio';
import { TIMELINE } from '../data/portfolio';

const ROLE_TAGS = {
  'NB Media Tech': ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'Fastify', 'Redis', 'RabbitMQ'],
  'Dot Com Infoway': ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
};

const EDU_SCORES = {
  'Master of Computer Applications (MCA)': { label: '8.1 CGPA', pct: 81 },
  'Bachelor of Computer Applications (BCA)': { label: '8.1 CGPA', pct: 81 },
  'Higher Secondary (12th) & SSLC (10th)': { label: '78% / 65%', pct: 78 },
};

const Experience = () => {
  const ref = useReveal();
  const [tab, setTab] = useState('all'); // all | work | edu
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);

  const workItems = TIMELINE.filter((t) => t.type === 'work');
  const eduItems = TIMELINE.filter((t) => t.type === 'edu');
  const selectedWork = workItems[activeWorkIdx] || workItems[0];

  return (
    <section id="experience" style={{ padding: '96px 0' }}>
      <div ref={ref} className="wrap reveal">
        {/* Header + Filter Switcher */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 20,
            marginBottom: 42,
            paddingBottom: 24,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div>
            <span className="mono" style={{ color: 'var(--pink)', display: 'block', marginBottom: 8 }}>
              Career &amp; Academics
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
              Experience &amp; <em className="serif-italic">Education</em>
            </h2>
          </div>

          {/* Segmented Pill Tabs */}
          <div
            style={{
              display: 'inline-flex',
              padding: 4,
              borderRadius: 999,
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              gap: 4,
            }}
          >
            {[
              { id: 'all', label: 'Split View' },
              { id: 'work', label: 'Experience' },
              { id: 'edu', label: 'Education' },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    position: 'relative',
                    padding: '7px 16px',
                    borderRadius: 999,
                    border: 'none',
                    background: 'transparent',
                    color: active ? 'var(--bg)' : 'var(--gray)',
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    zIndex: 1,
                    transition: 'color 0.2s',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 999,
                        background: 'var(--ink)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Asymmetric Grid */}
        <div
          className={tab === 'all' ? 'grid grid-cols-1 lg:grid-cols-2 gap-6 items-start' : 'grid grid-cols-1 gap-6 items-start'}
        >
          {/* Work Experience Column */}
          {(tab === 'all' || tab === 'work') && (
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                borderRadius: 26,
                padding: 'clamp(18px, 3vw, 26px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: 'var(--pink-soft)',
                      color: 'var(--pink)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Briefcase size={17} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>Work Experience</div>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--gray)' }}>
                      Click a role to inspect
                    </div>
                  </div>
                </div>
                <span className="mono" style={{ fontSize: 10, color: 'var(--gray)' }}>
                  0{workItems.length} Roles
                </span>
              </div>

              {/* Role Selector Tabs */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 }}>
                {workItems.map((w, idx) => {
                  const isActive = idx === activeWorkIdx;
                  return (
                    <button
                      key={w.org}
                      type="button"
                      onClick={() => setActiveWorkIdx(idx)}
                      style={{
                        textAlign: 'left',
                        padding: '14px 16px',
                        borderRadius: 16,
                        border: `1.5px solid ${isActive ? 'var(--pink)' : 'var(--line)'}`,
                        background: isActive ? 'var(--pink-soft)' : 'var(--bg)',
                        cursor: 'pointer',
                        transition: 'border-color 0.2s, background 0.2s, transform 0.2s',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span className="mono" style={{ fontSize: 10, color: isActive ? 'var(--pink)' : 'var(--gray)' }}>
                          0{idx + 1}
                        </span>
                        <ArrowUpRight size={14} style={{ color: isActive ? 'var(--pink)' : 'var(--gray)' }} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>{w.org}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--gray)', marginTop: 2 }}>{w.role}</div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Role Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedWork.org}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  style={{
                    padding: 20,
                    borderRadius: 18,
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 10,
                      marginBottom: 14,
                    }}
                  >
                    <div>
                      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{selectedWork.role}</h3>
                      <div style={{ fontSize: 13.5, color: 'var(--pink)', fontWeight: 500, marginTop: 2 }}>
                        {selectedWork.org}
                      </div>
                    </div>
                    <span
                      className="mono"
                      style={{
                        padding: '5px 12px',
                        borderRadius: 999,
                        background: 'var(--surface)',
                        border: '1px solid var(--line)',
                        color: 'var(--gray)',
                        fontSize: 10,
                      }}
                    >
                      {selectedWork.period}
                    </span>
                  </div>

                  {/* Role Tech Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                    {(ROLE_TAGS[selectedWork.org] || []).map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '3px 10px',
                          borderRadius: 999,
                          background: 'var(--surface)',
                          border: '1px solid var(--line)',
                          fontSize: 11.5,
                          fontWeight: 500,
                          color: 'var(--ink)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {selectedWork.points.map((pt, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          gap: 10,
                          alignItems: 'flex-start',
                          fontSize: 14,
                          color: 'var(--gray)',
                          lineHeight: 1.6,
                        }}
                      >
                        <span className="mono" style={{ color: 'var(--pink)', fontSize: 10, marginTop: 4 }}>
                          0{i + 1}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Education Column */}
          {(tab === 'all' || tab === 'edu') && (
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                borderRadius: 26,
                padding: 'clamp(18px, 3vw, 26px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: 'rgba(190, 242, 100, 0.25)',
                      color: 'var(--ink)',
                      display: 'grid',
                      placeItems: 'center',
                      border: '1px solid var(--line)',
                    }}
                  >
                    <GraduationCap size={18} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>Education</div>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--gray)' }}>
                      Academic Track
                    </div>
                  </div>
                </div>
                <span className="mono" style={{ fontSize: 10, color: 'var(--gray)' }}>
                  2018 – 2026
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {eduItems.map((edu) => {
                  const scoreInfo = EDU_SCORES[edu.role] || { label: edu.points[0], pct: 80 };
                  return (
                    <div
                      key={edu.role}
                      style={{
                        padding: '18px 20px',
                        borderRadius: 18,
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        transition: 'border-color 0.2s, transform 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--pink)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--line)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: 10,
                          marginBottom: 6,
                        }}
                      >
                        <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 600, lineHeight: 1.3 }}>
                          {edu.role}
                        </h3>
                        <span
                          className="mono"
                          style={{
                            padding: '3px 10px',
                            borderRadius: 999,
                            background: 'var(--yellow)',
                            color: '#141414',
                            fontSize: 10,
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {scoreInfo.label}
                        </span>
                      </div>

                      <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--gray)' }}>{edu.org}</p>

                      {/* Score Progress Bar */}
                      <div
                        style={{
                          height: 5,
                          borderRadius: 999,
                          background: 'var(--surface-alt)',
                          overflow: 'hidden',
                          marginBottom: 10,
                        }}
                      >
                        <div
                          style={{
                            width: `${scoreInfo.pct}%`,
                            height: '100%',
                            borderRadius: 999,
                            background: 'linear-gradient(90deg, var(--pink), #06B6D4)',
                          }}
                        />
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 8,
                          fontSize: 12.5,
                          color: 'var(--gray)',
                        }}
                      >
                        <span>{edu.points[edu.points.length - 1]}</span>
                        <span className="mono" style={{ fontSize: 10 }}>
                          {edu.period}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
