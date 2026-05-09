import { useReveal } from '../hooks/usePortfolio';
import { PROJECTS } from '../data/portfolio';
import { GithubIcon, ExternalIcon } from './Icons';
import SectionLabel from './SectionLabel';

const ProjectCard = ({ project }) => (
  <div className="project-card">
    {/* Accent top bar */}
    <div style={{ height: 3, background: `linear-gradient(90deg, ${project.accent}, ${project.accent}55)` }} />

    <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '2.2rem' }}>{project.emoji}</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '5px 12px', borderRadius: 8,
              border: '1px solid var(--border)', textDecoration: 'none',
              color: 'var(--muted)', fontSize: '0.75rem', transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = project.accent; e.currentTarget.style.color = project.accent; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}
          >
            <GithubIcon size={13} /> Code
          </a>
        </div>
      </div>

      {/* Title & description */}
      <div>
        <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: 4 }}>
          {project.title}
        </h3>
        <p style={{ fontSize: '0.78rem', fontWeight: 600, color: project.accent, marginBottom: 10 }}>
          {project.sub}
        </p>
        <p style={{ fontSize: '0.86rem', lineHeight: 1.7, color: 'var(--muted)' }}>
          {project.desc}
        </p>
      </div>

      {/* Stack tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', paddingTop: 8 }}>
        {project.stack.map((tech) => (
          <span
            key={tech}
            style={{
              padding: '3px 9px', borderRadius: 6,
              background: 'var(--card)', border: '1px solid var(--border)',
              color: 'var(--muted)', fontSize: '0.72rem', fontWeight: 500,
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Projects = () => {
  const ref = useReveal();

  return (
    <section id="projects" style={{ padding: '96px 0', background: 'var(--card)' }}>
      <div
        ref={ref}
        className="reveal"
        style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}
      >
        <SectionLabel text="What I've Built" />
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 40 }}>
          Featured <span className="grad">Projects</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 22 }}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div style={{ marginTop: 36, textAlign: 'center' }}>
          <a
            href="https://github.com/VasanthanVK"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <GithubIcon size={15} /> View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
