import { useEffect, useMemo, useRef } from 'react';

const buildStarburstPoints = (spikes = 16, innerR = 41, outerR = 48) => {
  const pts = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const angle = (Math.PI * i) / spikes;
    const r = i % 2 ? innerR : outerR;
    pts.push(`${(50 + r * Math.cos(angle)).toFixed(1)},${(50 + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
};

const StarburstSticker = ({ line1, line2, fill, stroke, ink, size = 92, style }) => {
  const points = useMemo(() => buildStarburstPoints(), []);
  const maxLen = Math.max(line1.length, line2.length);
  const fontSize = maxLen > 12 ? 13 : maxLen > 7 ? 15.5 : 19;
  const lineGap = maxLen > 10 ? 15 : 18;

  return (
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: size,
        height: size,
        filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.14))',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <polygon
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeDasharray="3 2.5"
        />
        <text
          x="50"
          y={50 - lineGap * 0.25}
          textAnchor="middle"
          fontFamily="Caveat, cursive"
          fontWeight="700"
          fontSize={fontSize}
          fill={ink}
        >
          {line1}
          <tspan x="50" dy={lineGap}>
            {line2}
          </tspan>
        </text>
      </svg>
    </span>
  );
};

const Lanyard = () => {
  const wrapRef = useRef(null);
  const rigRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const rig = rigRef.current;
    const wrap = wrapRef.current;
    const badge = badgeRef.current;
    if (!rig || !wrap || !badge) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let ang = reduce ? 0 : 22;
    let vel = 0;
    let dragging = false;
    let grab = 0;
    let t = 0;
    let rafId = 0;

    const anchor = () => {
      const r = wrap.getBoundingClientRect();
      return [r.left + rig.offsetLeft + rig.offsetWidth / 2, r.top + rig.offsetTop];
    };

    const pointerAngle = (e) => {
      const [ax, ay] = anchor();
      return (-Math.atan2(e.clientX - ax, e.clientY - ay) * 180) / Math.PI;
    };

    const draw = () => {
      rig.style.transform = `rotate(${ang}deg)`;
    };

    const onPointerDown = (e) => {
      dragging = true;
      grab = pointerAngle(e) - ang;
      vel = 0;
      badge.setPointerCapture(e.pointerId);
    };

    const onPointerMoveBadge = (e) => {
      if (!dragging) return;
      const prev = ang;
      ang = Math.max(-70, Math.min(70, pointerAngle(e) - grab));
      vel = ang - prev;
      draw();
    };

    const onDrop = () => {
      dragging = false;
      if (reduce) {
        ang = 0;
        draw();
      }
    };

    const onPointerMoveWrap = (e) => {
      if (!dragging && fine && !reduce) {
        vel -= Math.max(-6, Math.min(6, e.movementX)) * 0.012;
      }
    };

    const swing = () => {
      if (!dragging) {
        t += 0.016;
        const target = Math.sin(t * 1.3) * 1.2;
        vel += (target - ang) * 0.02;
        vel *= 0.965;
        ang += vel;
        draw();
      }
      rafId = requestAnimationFrame(swing);
    };

    badge.addEventListener('pointerdown', onPointerDown);
    badge.addEventListener('pointermove', onPointerMoveBadge);
    badge.addEventListener('pointerup', onDrop);
    badge.addEventListener('pointercancel', onDrop);
    wrap.addEventListener('pointermove', onPointerMoveWrap);

    draw();
    if (!reduce) {
      rafId = requestAnimationFrame(swing);
    }

    return () => {
      cancelAnimationFrame(rafId);
      badge.removeEventListener('pointerdown', onPointerDown);
      badge.removeEventListener('pointermove', onPointerMoveBadge);
      badge.removeEventListener('pointerup', onDrop);
      badge.removeEventListener('pointercancel', onDrop);
      wrap.removeEventListener('pointermove', onPointerMoveWrap);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{
        position: 'relative',
        zIndex: 2,
        minHeight: 500,
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      <div
        ref={rigRef}
        style={{
          position: 'relative',
          top: -64,
          width: 'min(340px, 100%)',
          transformOrigin: '50% 0',
          willChange: 'transform',
        }}
      >
        {/* Black Lanyard Strap */}
        <div
          aria-hidden="true"
          style={{
            width: 34,
            height: 175,
            margin: '0 auto',
            background: '#1a1a1a',
            color: '#fff',
            writingMode: 'vertical-rl',
            fontFamily: 'var(--mono)',
            fontWeight: 500,
            fontSize: 10,
            lineHeight: '34px',
            letterSpacing: '0.3em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textAlign: 'center',
            boxShadow: 'inset -5px 0 7px -5px rgba(255,255,255,0.28)',
          }}
        >
          VASANTHAN ✦ MERN ✦ NEXT ✦ AI ✦
        </div>

        {/* Metallic Clip SVG */}
        <svg
          width="56"
          height="74"
          viewBox="0 0 56 74"
          aria-hidden="true"
          style={{ display: 'block', margin: '-2px auto 0', position: 'relative', zIndex: 2 }}
        >
          <defs>
            <linearGradient id="lanyard-metal" x1="0" x2="1">
              <stop offset="0" stopColor="#555" />
              <stop offset="0.45" stopColor="#e6e6e6" />
              <stop offset="1" stopColor="#4a4a4a" />
            </linearGradient>
          </defs>
          <rect x="12" y="0" width="32" height="14" rx="3" fill="#0d0d0d" />
          <rect x="17" y="11" width="22" height="26" rx="5" fill="url(#lanyard-metal)" stroke="#444" strokeWidth="1" />
          <rect x="25" y="34" width="6" height="10" fill="url(#lanyard-metal)" />
          <ellipse cx="28" cy="57" rx="13" ry="14" fill="none" stroke="url(#lanyard-metal)" strokeWidth="5" />
        </svg>

        {/* ID Card Badge */}
        <div
          ref={badgeRef}
          role="img"
          data-cursor="Drag"
          aria-label="ID badge with Vasanthan's photo: Full Stack Developer. You can drag it."
          style={{
            position: 'relative',
            width: 'min(340px, 100%)',
            margin: '-24px auto 0',
            padding: '14px 16px 16px',
            borderRadius: 22,
            background: '#F1EFEC',
            color: '#141414',
            cursor: 'grab',
            userSelect: 'none',
            touchAction: 'none',
            overflow: 'visible',
            boxShadow: '0 40px 60px -30px rgba(0,0,0,0.4), 0 2px 0 #fff inset, 0 0 0 1px rgba(0,0,0,0.06)',
          }}
        >
          {/* Punch Slot */}
          <div
            style={{
              width: 62,
              height: 11,
              margin: '0 auto 6px',
              borderRadius: 99,
              background: 'var(--bg)',
              boxShadow: 'inset 0 2px 3px rgba(0,0,0,0.22)',
            }}
          />

          {/* Stacked Anton Typography Pattern */}
          <div
            aria-hidden="true"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              fontFamily: '"Anton", sans-serif',
              fontSize: 'clamp(48px, 13vw, 64px)',
              lineHeight: 0.88,
              letterSpacing: '0.01em',
              textTransform: 'uppercase',
              overflow: 'hidden',
              height: 310,
              paddingTop: 6,
            }}
          >
            {['DEVELOPER', 'ENGINEER', 'DEVELOPER', 'ENGINEER', 'DEVELOPER'].map((word, i) => (
              <span
                key={i}
                style={{
                  color: i % 2 === 0 ? 'rgba(37, 99, 235, 0.22)' : 'rgba(20, 20, 20, 0.11)',
                }}
              >
                {word}
              </span>
            ))}
          </div>

          {/* Tilted Color Photo Frame */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 68,
              width: 'min(196px, 58%)',
              height: 248,
              border: '6px solid #fff',
              borderRadius: 22,
              overflow: 'hidden',
              transform: 'translateX(-50%) rotate(-3deg)',
              boxShadow: '0 16px 30px -12px rgba(0,0,0,0.34)',
            }}
          >
            <img
              src="/vasanth photo.jpeg"
              alt="Vasanthan P"
              draggable={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Starburst Stickers */}
          <StarburstSticker
            line1="Full"
            line2="stack"
            fill="#ffffff"
            stroke="#2563EB"
            ink="#2563EB"
            style={{ left: 22, top: 92, transform: 'rotate(-12deg)' }}
          />
          <StarburstSticker
            line1="next Learn →"
            line2="RAG, LLM"
            fill="#BEF264"
            stroke="#141414"
            ink="#141414"
            size={106}
            style={{ right: 8, top: 242, transform: 'rotate(10deg)' }}
          />

          {/* Dashed Footer */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 8,
              paddingTop: 12,
              borderTop: '1px dashed rgba(0,0,0,0.16)',
            }}
          >
            <b style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 26, lineHeight: 1, letterSpacing: '-0.01em' }}>
              Vasanthan P
            </b>
            <span className="mono" style={{ color: '#6F6B65', textAlign: 'right', fontSize: 10 }}>
              Open to Relocate
              <br />
              № 2026
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lanyard;
