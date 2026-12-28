import { useEffect } from 'react';
import { Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PROJECTS, SKILLS, TIMELINE } from '../data/portfolio';

const CV_PDF_URL = 'https://drive.google.com/file/d/1AW7ZJtHX4wQNyWpw_aXarKZr55sscLyb/view?usp=drive_link';

const ResumePage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const experiences = TIMELINE.filter((item) => item.type === 'work');
  const education = TIMELINE.filter((item) => item.type === 'edu');

  return (
    <main className="wrap" style={{ paddingTop: 120, paddingBottom: 96, maxWidth: 960 }}>
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <span className="mono" style={{ color: 'var(--gray)', letterSpacing: '0.14em' }}>
          RESUME · VASANTHAN P
        </span>

        <a
          href={CV_PDF_URL}
          target="_blank"
          rel="noreferrer"
          data-cursor="PDF"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 20px',
            borderRadius: 999,
            background: 'var(--ink)',
            color: 'var(--bg)',
            textDecoration: 'none',
            fontSize: 13,
            fontWeight: 500,
            transition: 'background 0.2s, transform 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--pink)';
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--ink)';
            e.currentTarget.style.color = 'var(--bg)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <Download size={14} /> Download PDF
        </a>
      </div>

      {/* Main Resume Sheet */}
      <article
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 26,
          padding: 'clamp(28px, 4.5vw, 52px)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Header Identity */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 28,
            paddingBottom: 30,
            borderBottom: '1px solid var(--line)',
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 20,
              overflow: 'hidden',
              flexShrink: 0,
              border: '1px solid var(--line)',
              background: 'var(--surface-alt)',
            }}
          >
            <img
              src="/vasanth photo.jpeg"
              alt="Vasanthan P"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
            />
          </div>

          <div style={{ flex: '1 1 280px' }}>
            <h1
              style={{
                fontFamily: 'var(--serif)',
                fontWeight: 400,
                fontSize: 'clamp(34px, 4.5vw, 50px)',
                lineHeight: 1.02,
                letterSpacing: '-0.02em',
                margin: '0 0 6px',
              }}
            >
              Vasanthan P
            </h1>
            <p style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 500, color: 'var(--ink)' }}>
              Full Stack Developer
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px 18px',
                fontSize: 13,
                color: 'var(--gray)',
                marginBottom: 14,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={14} /> Open to Relocate
              </span>
              <a
                href="mailto:kumarvasanthan26@gmail.com"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, textDecoration: 'none' }}
              >
                <Mail size={14} /> kumarvasanthan26@gmail.com
              </a>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { href: 'https://linkedin.com/in/vasanthan-p', label: 'LinkedIn', icon: <LinkedinIcon size={15} /> },
                { href: 'https://github.com/VasanthanVK', label: 'GitHub', icon: <GithubIcon size={15} /> },
                { href: 'mailto:kumarvasanthan26@gmail.com', label: 'Email', icon: <Mail size={15} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.label === 'Email' ? undefined : '_blank'}
                  rel={s.label === 'Email' ? undefined : 'noreferrer'}
                  aria-label={s.label}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 999,
                    border: '1px solid var(--line)',
                    background: 'var(--bg)',
                    display: 'grid',
                    placeItems: 'center',
                    textDecoration: 'none',
                    color: 'var(--ink)',
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Two-Column Resume Body */}
        <div
          className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-10 items-start"
        >
          {/* Left Column: Profile, Experience, Projects */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
            {/* Profile */}
            <section>
              <h2 className="mono" style={{ color: 'var(--pink)', margin: '0 0 10px' }}>
                Profile
              </h2>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: 'var(--gray)' }}>
                Full Stack Developer with hands-on experience building responsive and scalable web applications using
                React.js, Next.js, JavaScript, TypeScript, Node.js, and Express.js. Skilled in developing RESTful APIs,
                managing databases using MongoDB, PostgreSQL, and MySQL, and working with Docker, CI/CD, Redis, and
                RabbitMQ.
              </p>
            </section>

            {/* Experience */}
            <section>
              <h2 className="mono" style={{ color: 'var(--pink)', margin: '0 0 16px' }}>
                Experience
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                {experiences.map((exp) => (
                  <div key={exp.role}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        flexWrap: 'wrap',
                        gap: 8,
                      }}
                    >
                      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{exp.role}</h3>
                      <span className="mono" style={{ fontSize: 10, color: 'var(--gray)' }}>
                        {exp.period}
                      </span>
                    </div>
                    <p style={{ margin: '2px 0 8px', fontSize: 13.5, color: 'var(--gray)' }}>{exp.org}</p>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: 18,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 5,
                        fontSize: 13.5,
                        lineHeight: 1.6,
                        color: 'var(--gray)',
                      }}
                    >
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section>
              <h2 className="mono" style={{ color: 'var(--pink)', margin: '0 0 16px' }}>
                Projects
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {PROJECTS.slice(0, 3).map((proj) => (
                  <div key={proj.slug}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        flexWrap: 'wrap',
                        gap: 8,
                      }}
                    >
                      <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{proj.shortTitle}</h3>
                      <span className="mono" style={{ fontSize: 10, color: 'var(--gray)' }}>
                        {proj.year}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: 13.5, lineHeight: 1.6, color: 'var(--gray)' }}>
                      {proj.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Skills & Education */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {Object.entries(SKILLS).map(([category, items]) => (
              <section key={category}>
                <h2 className="mono" style={{ color: 'var(--pink)', margin: '0 0 10px' }}>
                  {category}
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {items.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 999,
                        background: 'var(--bg)',
                        border: '1px solid var(--line)',
                        fontSize: 12.5,
                        fontWeight: 500,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            ))}

            {/* Education */}
            <section>
              <h2 className="mono" style={{ color: 'var(--pink)', margin: '0 0 12px' }}>
                Education
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {education.map((edu) => (
                  <div key={edu.role}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{edu.role}</div>
                    <div style={{ fontSize: 13, color: 'var(--gray)', marginTop: 2 }}>{edu.org}</div>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--gray)', marginTop: 4 }}>
                      {edu.period} · {edu.points[0]}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
};

export default ResumePage;
