import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { GithubIcon } from './Icons';
import { useReveal } from '../hooks/usePortfolio';
import { PROJECTS } from '../data/portfolio';

const Projects = ({ dark }) => {
  const ref = useReveal();

  return (
    <section id="projects" style={{ padding: '96px 0' }}>
      <div ref={ref} className="wrap reveal">
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
            marginBottom: 48,
            paddingBottom: 24,
            borderBottom: '1px solid var(--line)',
          }}
        >
          <div>
            <span className="mono" style={{ color: 'var(--gray)', display: 'block', marginBottom: 8 }}>
              Selected Works
            </span>
            <h2
              style={{
                fontFamily: 'var(--serif)',
                fontWeight: 400,
                fontSize: 'clamp(36px, 5vw, 64px)',
                lineHeight: 1,
                letterSpacing: '-0.025em',
                margin: 0,
              }}
            >
              Things I&apos;ve <em className="serif-italic">built</em> &amp; shipped
            
            </h2>
          </div>

          <p style={{ maxWidth: 380, margin: 0, color: 'var(--gray)', fontSize: 15, lineHeight: 1.6 }}>
            Full-stack MERN applications, Gemini AI workflows, and real-time systems with clean architecture.
          </p>
        </div>

        {/* Alternating Editorial Project List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {PROJECTS.map((project, idx) => {
            const isFlipped = idx % 2 === 1;
            const stageBg = dark ? project.stageDarkBg : project.stageBg;

            return (
              <article
                key={project.slug}
                className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 p-4 sm:p-6 items-stretch"
                style={{
                  borderRadius: 28,
                  background: 'var(--surface)',
                  border: '1px solid var(--line)',
                  transition: 'border-color 0.25s, transform 0.3s var(--ease)',
                }}
              >
                {/* Copy Card */}
                <div
                  className={isFlipped ? 'lg:order-2' : 'lg:order-1'}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 20,
                    padding: '10px 8px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        marginBottom: 14,
                      }}
                    >
                      <span className="mono" style={{ color: 'var(--gray)' }}>
                        {project.label}
                      </span>
                      <span
                        className="mono"
                        style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: 'var(--surface-alt)',
                          color: 'var(--gray)',
                          fontSize: 10,
                        }}
                      >
                        {project.year}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--serif)',
                        fontWeight: 400,
                        fontSize: 'clamp(26px, 3vw, 34px)',
                        lineHeight: 1.12,
                        letterSpacing: '-0.02em',
                        margin: '0 0 14px',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p style={{ margin: '0 0 18px', color: 'var(--gray)', fontSize: 15, lineHeight: 1.65 }}>
                      {project.desc}
                    </p>

                    {/* Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            padding: '4px 11px',
                            borderRadius: 999,
                            border: '1px solid var(--line)',
                            background: 'var(--bg)',
                            color: 'var(--gray)',
                            fontSize: 12,
                            fontWeight: 500,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Links */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: 16,
                      paddingTop: 16,
                      borderTop: '1px solid var(--line)',
                    }}
                  >
                    <Link
                      to={`/work/${project.slug}`}
                      data-cursor="Read"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 7,
                        padding: '9px 18px',
                        borderRadius: 999,
                        background: 'var(--ink)',
                        color: 'var(--bg)',
                        textDecoration: 'none',
                        fontSize: 13,
                        fontWeight: 500,
                        transition: 'background 0.2s',
                      }}
                    >
                      <BookOpen size={14} /> About project
                    </Link>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        textDecoration: 'none',
                        fontSize: 14,
                        fontWeight: 500,
                        color: 'var(--ink)',
                      }}
                    >
                      <GithubIcon size={15} /> View source <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                {/* Visual Device Stage */}
                <div
                  className={isFlipped ? 'lg:order-1' : 'lg:order-2'}
                  style={{
                    position: 'relative',
                    borderRadius: 20,
                    background: stageBg,
                    padding: '24px 18px 0',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    minHeight: 270,
                    border: '1px solid var(--line)',
                  }}
                >
                  {/* Soft ambient glow */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      width: 240,
                      height: 240,
                      borderRadius: '50%',
                      background: project.stageGlow,
                      filter: 'blur(65px)',
                      opacity: dark ? 0.22 : 0.48,
                      top: -40,
                      right: -40,
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Browser Device Frame */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      background: 'var(--surface)',
                      border: '1px solid var(--line)',
                      borderBottom: 'none',
                      borderRadius: '16px 16px 0 0',
                      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
                      overflow: 'hidden',
                    }}
                  >
                    {/* Browser Chrome */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 14px',
                        borderBottom: '1px solid var(--line)',
                        background: 'var(--surface-alt)',
                      }}
                    >
                      <div style={{ display: 'flex', gap: 6 }}>
                        <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#FF5F56' }} />
                        <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#FFBD2E' }} />
                        <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#27C93F' }} />
                      </div>
                      <span className="mono" style={{ fontSize: 9, color: 'var(--gray)' }}>
                        {project.slug}.app
                      </span>
                      <span style={{ fontSize: 16 }}>{project.emoji}</span>
                    </div>

                    {/* Interactive Preview Terminal / UI */}
                    <div style={{ padding: '20px 18px 26px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{project.shortTitle}</div>
                      <div style={{ fontSize: 12, color: project.accent, fontWeight: 500 }}>{project.sub}</div>
                      <div
                        style={{
                          marginTop: 4,
                          padding: 12,
                          borderRadius: 12,
                          background: 'var(--bg)',
                          border: '1px solid var(--line)',
                          fontFamily: 'var(--mono)',
                          fontSize: 11,
                          lineHeight: 1.7,
                          color: 'var(--gray)',
                        }}
                      >
                        {project.previewLines.map((line) => (
                          <div key={line}>› {line}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
