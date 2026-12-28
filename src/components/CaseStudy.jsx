import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROJECTS } from '../data/portfolio';

const CaseStudy = ({ dark }) => {
  const { slug } = useParams();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[currentIndex] || PROJECTS[0];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  return (
    <main className="wrap" style={{ paddingTop: 120, paddingBottom: 96 }}>
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          textDecoration: 'none',
          color: 'var(--gray)',
          fontSize: 14,
          fontWeight: 500,
          marginBottom: 32,
        }}
      >
        <ArrowLeft size={16} /> Back to portfolio
      </Link>

      {/* Header */}
      <div style={{ maxWidth: 820, marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <span className="mono" style={{ color: 'var(--pink)' }}>
            {project.label}
          </span>
          <span className="mono" style={{ color: 'var(--gray)' }}>
            · {project.year}
          </span>
        </div>

        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontWeight: 400,
            fontSize: 'clamp(36px, 5vw, 66px)',
            lineHeight: 1.04,
            letterSpacing: '-0.03em',
            margin: '0 0 20px',
          }}
        >
          {project.title}
        </h1>

        <p style={{ fontSize: 18, color: 'var(--gray)', lineHeight: 1.65, margin: '0 0 24px' }}>
          {project.desc}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '11px 20px',
              borderRadius: 999,
              background: 'var(--ink)',
              color: 'var(--bg)',
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            <GithubIcon size={16} /> View GitHub Repository <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      {/* Stage Banner */}
      <div
        style={{
          borderRadius: 26,
          background: dark ? project.stageDarkBg : project.stageBg,
          border: '1px solid var(--line)',
          padding: '36px 28px',
          marginBottom: 48,
        }}
      >
        <div
          style={{
            maxWidth: 760,
            marginInline: 'auto',
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            borderRadius: 18,
            padding: 24,
            boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 28 }}>{project.emoji}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 17 }}>{project.shortTitle}</div>
              <div style={{ fontSize: 13, color: project.accent }}>{project.sub}</div>
            </div>
          </div>
          <div
            style={{
              padding: 16,
              borderRadius: 12,
              background: 'var(--bg)',
              border: '1px solid var(--line)',
              fontFamily: 'var(--mono)',
              fontSize: 12,
              lineHeight: 1.8,
              color: 'var(--gray)',
            }}
          >
            {project.previewLines.map((line) => (
              <div key={line}>› {line}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Problem & Solution */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          marginBottom: 48,
        }}
      >
        <div
          style={{
            padding: 28,
            borderRadius: 22,
            background: 'var(--surface)',
            border: '1px solid var(--line)',
          }}
        >
          <span className="mono" style={{ color: 'var(--pink)', display: 'block', marginBottom: 10 }}>
            01 / The Problem
          </span>
          <p style={{ margin: 0, color: 'var(--gray)', lineHeight: 1.7 }}>{project.problem}</p>
        </div>

        <div
          style={{
            padding: 28,
            borderRadius: 22,
            background: 'var(--surface)',
            border: '1px solid var(--line)',
          }}
        >
          <span className="mono" style={{ color: 'var(--green)', display: 'block', marginBottom: 10 }}>
            02 / The Solution
          </span>
          <p style={{ margin: 0, color: 'var(--gray)', lineHeight: 1.7 }}>{project.solution}</p>
        </div>
      </div>

      {/* Highlights & Stack */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          marginBottom: 56,
        }}
      >
        <div
          style={{
            padding: 28,
            borderRadius: 22,
            background: 'var(--surface)',
            border: '1px solid var(--line)',
          }}
        >
          <span className="mono" style={{ color: 'var(--gray)', display: 'block', marginBottom: 14 }}>
            Key Engineering Highlights
          </span>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {project.highlights.map((item) => (
              <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 15, lineHeight: 1.6 }}>
                <CheckCircle2 size={18} style={{ color: 'var(--pink)', flexShrink: 0, marginTop: 3 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            padding: 28,
            borderRadius: 22,
            background: 'var(--surface)',
            border: '1px solid var(--line)',
          }}
        >
          <span className="mono" style={{ color: 'var(--gray)', display: 'block', marginBottom: 14 }}>
            Tech Stack Used
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {project.stack.map((tech) => (
              <span
                key={tech}
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: 'var(--bg)',
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Next Project */}
      <Link
        to={`/work/${nextProject.slug}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 28px',
          borderRadius: 22,
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          textDecoration: 'none',
        }}
      >
        <div>
          <span className="mono" style={{ color: 'var(--gray)', display: 'block', marginBottom: 4 }}>
            Next Case Study
          </span>
          <span style={{ fontFamily: 'var(--serif)', fontSize: 28 }}>{nextProject.shortTitle}</span>
        </div>
        <ArrowRight size={22} style={{ color: 'var(--pink)' }} />
      </Link>
    </main>
  );
};

export default CaseStudy;
