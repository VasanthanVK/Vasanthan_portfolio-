import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  Atom,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  FileJson,
  Flame,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  LayoutGrid,
  Leaf,
  Lock,
  MessageSquare,
  Network,
  Palette,
  Radio,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Triangle,
  UserCheck,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react';
import { SKILLS, SKILL_COLORS } from '../data/portfolio';

const SKILL_ICON_MAP = {
  'React.js': Atom,
  'Next.js': Triangle,
  'React Native': Smartphone,
  TypeScript: FileCode2,
  'JavaScript (ES6+)': Braces,
  HTML5: Code2,
  CSS3: Palette,
  'Tailwind CSS': Wind,
  Bootstrap: LayoutGrid,
  'Redux Toolkit': Boxes,
  'Context API': Network,
  Zustand: Cpu,
  'Node.js': Server,
  'Express.js': Zap,
  Fastify: Flame,
  Django: Layers,
  Python: Code2,
  'RESTful APIs': Globe,
  GraphQL: Network,
  Microservices: Boxes,
  'Socket.IO': Radio,
  Swagger: FileJson,
  MongoDB: Leaf,
  PostgreSQL: Database,
  MySQL: Database,
  Supabase: Zap,
  Redis: Flame,
  RabbitMQ: MessageSquare,
  JWT: KeyRound,
  OAuth: ShieldCheck,
  Clerk: UserCheck,
  RBAC: Lock,
  Docker: Container,
  'CI/CD': Workflow,
  'GitHub Actions': Workflow,
  Linux: Terminal,
  Nginx: Server,
  VPS: Cloud,
  'Git & GitHub': GitBranch,
  Postman: Send,
  SonarQube: Activity,
};

const getSkillIcon = (name, color) => {
  const Icon = SKILL_ICON_MAP[name] || Code2;
  return <Icon size={14} style={{ color, flexShrink: 0 }} />;
};

const ALL_SKILLS = Object.entries(SKILLS).flatMap(([category, items]) =>
  items.map((name) => ({ name, category, color: SKILL_COLORS[category] }))
);

const MarqueeRow = ({ items, reverse = false, duration = 28 }) => (
  <div style={{ overflow: 'hidden', width: '100%', maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)' }}>
    <motion.div
      animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
      style={{ display: 'flex', gap: 10, width: 'max-content', padding: '4px 0' }}
    >
      {[...items, ...items].map((item, idx) => (
        <span
          key={`${item.name}-${idx}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 15px',
            borderRadius: 999,
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            fontSize: 13,
            fontWeight: 500,
            whiteSpace: 'nowrap',
          }}
        >
          {getSkillIcon(item.name, item.color)}
          {item.name}
        </span>
      ))}
    </motion.div>
  </div>
);

const Skills = () => {
  const categories = Object.keys(SKILLS);
  const [selected, setSelected] = useState('All');

  const visibleEntries =
    selected === 'All'
      ? Object.entries(SKILLS)
      : Object.entries(SKILLS).filter(([cat]) => cat === selected);

  const half = Math.ceil(ALL_SKILLS.length / 2);
  const row1 = ALL_SKILLS.slice(0, half);
  const row2 = ALL_SKILLS.slice(half);

  return (
    <section id="skills" style={{ padding: '96px 0' }}>
      <div className="wrap">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 20,
            marginBottom: 32,
          }}
        >
          <div>
            <span className="mono" style={{ color: 'var(--pink)', display: 'block', marginBottom: 8 }}>
              Core Engineering Stack
            </span>
            <h2
              style={{
                fontFamily: 'var(--serif)',
                fontWeight: 400,
                fontSize: 'clamp(36px, 5vw, 62px)',
                lineHeight: 1.02,
                letterSpacing: '-0.025em',
                margin: 0,
              }}
            >
              Technical <em className="serif-italic">Skills</em>
              <sup style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--gray)', marginLeft: 8 }}>
                ({ALL_SKILLS.length})
              </sup>
            </h2>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 999,
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              fontSize: 12.5,
              color: 'var(--gray)',
            }}
          >
            <Layers size={14} style={{ color: 'var(--pink)' }} />
            <span>Full Stack · Distributed Systems · DevOps</span>
          </div>
        </div>

        {/* Dual Animated Marquee Ticker */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            marginBottom: 36,
            padding: '16px 0',
            borderTop: '1px solid var(--line)',
            borderBottom: '1px solid var(--line)',
          }}
        >
          <MarqueeRow items={row1} duration={30} />
          <MarqueeRow items={row2} reverse duration={34} />
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 26,
          }}
        >
          {['All', ...categories].map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                style={{
                  position: 'relative',
                  padding: '8px 16px',
                  borderRadius: 999,
                  border: `1px solid ${active ? 'transparent' : 'var(--line)'}`,
                  background: active ? 'transparent' : 'var(--surface)',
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
                    layoutId="skills-filter-pill"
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
                {cat}
              </button>
            );
          })}
        </div>

        {/* Animated Bento Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: selected === 'All' ? 'repeat(auto-fit, minmax(265px, 1fr))' : '1fr',
            gap: 18,
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleEntries.map(([category, items], catIdx) => {
              const color = SKILL_COLORS[category] || 'var(--pink)';
              return (
                <motion.div
                  layout
                  key={category}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: catIdx * 0.06 }}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--line)',
                    borderRadius: 24,
                    padding: 24,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Top Category Accent Bar */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 3,
                      background: `linear-gradient(90deg, ${color}, transparent)`,
                    }}
                  />

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 18,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <motion.span
                        animate={{ scale: [1, 1.3, 1], opacity: [0.85, 1, 0.85] }}
                        transition={{ duration: 2.4, repeat: Infinity, delay: catIdx * 0.4 }}
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: '50%',
                          background: color,
                          display: 'inline-block',
                          boxShadow: `0 0 10px ${color}`,
                        }}
                      />
                      <span className="mono" style={{ color: 'var(--ink)', fontSize: 11 }}>
                        {category}
                      </span>
                    </div>

                    <span
                      className="mono"
                      style={{
                        fontSize: 10,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        color: 'var(--gray)',
                      }}
                    >
                      {items.length}
                    </span>
                  </div>

                  {/* Interactive Skill Pills with Icons */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {items.map((skill, idx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.22, delay: idx * 0.025 }}
                        whileHover={{
                          y: -3,
                          scale: 1.05,
                          borderColor: color,
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 7,
                          padding: '6px 13px',
                          borderRadius: 999,
                          background: 'var(--bg)',
                          border: '1px solid var(--line)',
                          color: 'var(--ink)',
                          fontSize: 13,
                          fontWeight: 500,
                          cursor: 'default',
                          transition: 'box-shadow 0.2s',
                        }}
                      >
                        {getSkillIcon(skill, color)}
                        <span>{skill}</span>
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
