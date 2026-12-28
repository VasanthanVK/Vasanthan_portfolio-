import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    document.body.classList.add('has-custom-cursor');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }

      const target = e.target.closest('a, button, [data-cursor]');
      if (target) {
        setActive(true);
        setLabel(target.getAttribute('data-cursor') || '');
      } else {
        setActive(false);
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: -4,
          left: -4,
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: 'var(--pink)',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: active ? 0 : 1,
          transition: 'opacity 0.2s',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: active ? (label ? -18 : -20) : -16,
          left: active ? (label ? -34 : -20) : -16,
          width: active ? (label ? 68 : 40) : 32,
          height: active ? (label ? 36 : 40) : 32,
          borderRadius: 999,
          border: `1.5px solid ${active ? 'var(--pink)' : 'var(--ink)'}`,
          background: active ? 'var(--pink)' : 'transparent',
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          fontFamily: 'var(--mono)',
          fontSize: 10,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: active ? 0.92 : 0.45,
          transition: 'width 0.22s var(--ease), height 0.22s var(--ease), top 0.22s var(--ease), left 0.22s var(--ease), background 0.22s, border-color 0.22s, opacity 0.22s',
        }}
      >
        {label || null}
      </div>
    </>
  );
};

export default CustomCursor;
