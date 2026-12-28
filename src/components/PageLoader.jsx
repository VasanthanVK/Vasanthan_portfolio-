import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const PageLoader = () => {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 780;
    let raf = 0;

    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setShow(false), 120);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9000,
            pointerEvents: 'none',
            overflow: 'hidden',
          }}
        >
          {/* Top Split Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: '#0B0B0D',
            }}
          />

          {/* Bottom Split Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: '#0B0B0D',
            }}
          />

          {/* Center Boot Counter & Progress Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              padding: 24,
              color: '#F5F3EE',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <span
                style={{
                  fontFamily: 'var(--serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(44px, 8vw, 82px)',
                  lineHeight: 0.95,
                  color: '#FFFFFF',
                }}
              >
                Vasanthan<span style={{ color: '#3B82F6' }}>.</span>
              </span>
              <span
                className="mono"
                style={{
                  fontSize: 'clamp(14px, 2vw, 18px)',
                  color: '#BEF264',
                }}
              >
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            {/* Progress Track */}
            <div
              style={{
                width: 'min(280px, 72vw)',
                height: 3,
                borderRadius: 999,
                background: 'rgba(255, 255, 255, 0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #2563EB, #06B6D4, #BEF264)',
                  transition: 'width 40ms linear',
                }}
              />
            </div>

            <span className="mono" style={{ fontSize: 10, color: '#8E8B84', letterSpacing: '0.18em' }}>
              FULL STACK · MERN · AI Engineer
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
