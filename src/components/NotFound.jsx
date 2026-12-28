import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Compass, FileText, Terminal } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 18, y: ny * 18 });
  };

  return (
    <main
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="wrap"
      style={{
        minHeight: 'calc(100vh - 140px)',
        paddingTop: 126,
        paddingBottom: 88,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      {/* Floating Status Pill */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '7px 16px',
          borderRadius: 999,
          border: '1px solid var(--line)',
          background: 'var(--surface)',
          marginBottom: 28,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#EF4444',
            boxShadow: '0 0 10px #EF4444',
          }}
        />
        <span className="mono" style={{ fontSize: 10.5, color: 'var(--gray)' }}>
          ERROR 404 · ROUTE NOT FOUND
        </span>
      </motion.div>

      {/* Interactive Parallax 4 [0] 4 Display */}
      <motion.div
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(10px, 2.5vw, 28px)',
          marginBottom: 26,
          userSelect: 'none',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(92px, 18vw, 210px)',
            lineHeight: 0.85,
            letterSpacing: '-0.05em',
            color: 'var(--ink)',
          }}
        >
          4
        </span>

        {/* Animated Orbital Radar "0" */}
        <div
          style={{
            position: 'relative',
            width: 'clamp(88px, 15vw, 176px)',
            height: 'clamp(88px, 15vw, 176px)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              border: '2px dashed var(--pink)',
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              inset: 12,
              borderRadius: '50%',
              border: '2px solid transparent',
              borderTopColor: '#06B6D4',
              borderBottomColor: '#BEF264',
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '52%',
              height: '52%',
              borderRadius: '50%',
              background: 'var(--pink-soft)',
              border: '1px solid var(--pink)',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--pink)',
            }}
          >
            <Compass size={28} />
          </motion.div>
        </div>

        <span
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(92px, 18vw, 210px)',
            lineHeight: 0.85,
            letterSpacing: '-0.05em',
            color: 'var(--ink)',
          }}
        >
          4
        </span>
      </motion.div>

      {/* Headline & Copy */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        style={{
          fontFamily: 'var(--serif)',
          fontWeight: 400,
          fontSize: 'clamp(30px, 4.5vw, 52px)',
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          margin: '0 0 12px',
        }}
      >
        This route drifted <em className="serif-italic">off the grid</em>
      </motion.h1>

      <p style={{ maxWidth: 480, margin: '0 0 28px', color: 'var(--gray)', fontSize: 15.5, lineHeight: 1.65 }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
      </p>

      {/* Mini Route Debugger Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18 }}
        style={{
          width: 'min(520px, 100%)',
          background: '#111114',
          color: '#E5E7EB',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 18,
          padding: '14px 18px',
          textAlign: 'left',
          fontFamily: 'var(--mono)',
          fontSize: 12,
          lineHeight: 1.75,
          marginBottom: 30,
          boxShadow: '0 18px 44px rgba(0, 0, 0, 0.14)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9CA3AF', marginBottom: 6 }}>
          <Terminal size={13} style={{ color: '#3B82F6' }} />
          <span style={{ fontSize: 10 }}>ROUTER_DIAGNOSTIC</span>
        </div>
        <div>
          <span style={{ color: '#60A5FA' }}>GET</span>{' '}
          <span style={{ color: '#BEF264', wordBreak: 'break-all' }}>{location.pathname}</span>{' '}
          <span style={{ color: '#EF4444' }}>→ 404</span>
        </div>
        <div style={{ color: '#9CA3AF' }}>› status: &quot;No matching endpoint in portfolio&quot;</div>
      </motion.div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
        <Link
          to="/"
          data-cursor="Home"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 24px',
            borderRadius: 999,
            background: 'var(--pink)',
            color: '#fff',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 500,
            boxShadow: '0 10px 26px rgba(37, 99, 235, 0.28)',
            transition: 'transform 0.2s, opacity 0.2s',
          }}
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <Link
          to="/resume"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 22px',
            borderRadius: 999,
            border: '1px solid var(--line)',
            background: 'var(--surface)',
            color: 'var(--ink)',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          <FileText size={15} /> View Resume
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
