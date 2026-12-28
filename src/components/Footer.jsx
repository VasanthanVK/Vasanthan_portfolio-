import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Play, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'vasanthan-runner-best';

const Footer = () => {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('idle'); // idle | run | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [statusMsg, setStatusMsg] = useState('DODGE THE BUGS · SPACE, ↑ OR TAP TO JUMP');

  const engineRef = useRef({
    state: 'idle',
    t: 0,
    dist: 0,
    bonus: 0,
    speed: 310,
    playerY: 0,
    vy: 0,
    air: false,
    obs: [],
    stars: [],
    spawnIn: 360,
    starIn: 2.0,
    floor: 155,
  });

  const startGame = useCallback(() => {
    const e = engineRef.current;
    e.state = 'run';
    e.t = 0;
    e.dist = 0;
    e.bonus = 0;
    e.speed = 320;
    e.playerY = e.floor;
    e.vy = 0;
    e.air = false;
    e.obs = [];
    e.stars = [];
    e.spawnIn = 340;
    e.starIn = 1.8;
    setScore(0);
    setStatusMsg('DODGE THE BUGS · SPACE, ↑ OR TAP TO JUMP');
    setGameState('run');
  }, []);

  const jump = useCallback(() => {
    const e = engineRef.current;
    if (e.state !== 'run') {
      startGame();
      return;
    }
    if (!e.air) {
      e.vy = -560;
      e.air = true;
    }
  }, [startGame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      engineRef.current.floor = h - 32;
      if (!engineRef.current.air) {
        engineRef.current.playerY = engineRef.current.floor;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onKeyDown = (ev) => {
      if (['Space', 'ArrowUp', 'KeyW'].includes(ev.code)) {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
        if (engineRef.current.state === 'run' || document.activeElement === canvas) {
          ev.preventDefault();
          jump();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const frame = (now) => {
      const dt = Math.min(0.034, (now - last) / 1000 || 0.016);
      last = now;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const e = engineRef.current;

      if (e.state === 'run') {
        e.t += dt;
        e.speed = Math.min(700, 320 + e.t * 11);
        e.dist += e.speed * dt;

        e.vy += 1600 * dt;
        e.playerY += e.vy * dt;
        if (e.playerY >= e.floor) {
          e.playerY = e.floor;
          e.vy = 0;
          e.air = false;
        }

        e.spawnIn -= e.speed * dt;
        if (e.spawnIn <= 0) {
          const isBug = Math.random() > 0.45;
          e.obs.push({ x: w + 20, w: isBug ? 26 : 20, h: isBug ? 24 : 34, isBug });
          e.spawnIn = e.speed * (0.9 + Math.random() * 0.9) + 60;
        }

        e.starIn -= dt;
        if (e.starIn <= 0) {
          e.stars.push({ x: w + 20, y: e.floor - (66 + Math.random() * 50), got: false });
          e.starIn = 2.0 + Math.random() * 2.2;
        }

        e.obs.forEach((o) => {
          o.x -= e.speed * dt;
        });
        e.stars.forEach((s) => {
          s.x -= e.speed * dt;
        });
        e.obs = e.obs.filter((o) => o.x + o.w > -20);
        e.stars = e.stars.filter((s) => s.x > -20 && !s.got);

        const px1 = 56;
        const px2 = 84;
        const py1 = e.playerY - 32;
        const py2 = e.playerY - 4;

        for (const s of e.stars) {
          if (s.x - 10 < px2 && s.x + 10 > px1 && s.y - 10 < py2 && s.y + 10 > py1) {
            s.got = true;
            e.bonus += 15;
          }
        }

        const currentScore = Math.floor(e.dist / 14) + e.bonus;
        setScore(currentScore);

        for (const o of e.obs) {
          if (o.x + 4 < px2 && o.x + o.w - 4 > px1 && e.floor - o.h + 4 < py2) {
            e.state = 'over';
            setGameState('over');
            if (currentScore > best) {
              setBest(currentScore);
              try {
                localStorage.setItem(STORAGE_KEY, String(currentScore));
              } catch {
                // ignore storage errors
              }
              setStatusMsg(`NEW HIGH SCORE: ${currentScore}!`);
            } else {
              setStatusMsg(`A ${o.isBug ? 'BUG' : 'SPIKE'} GOT YOU · SCORE ${currentScore}`);
            }
            break;
          }
        }
      }

      ctx.clearRect(0, 0, w, h);

      // Subtle dark skyline blocks in background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      for (let x = 20; x < w; x += 180) {
        ctx.fillRect(x, e.floor - 70, 44, 70);
        ctx.fillRect(x + 52, e.floor - 105, 58, 105);
        ctx.fillRect(x + 118, e.floor - 52, 36, 52);
      }

      // Ground line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, e.floor);
      ctx.lineTo(w, e.floor);
      ctx.stroke();

      // Player
      const py = e.playerY;
      ctx.fillStyle = '#F5F3EE';
      ctx.beginPath();
      ctx.roundRect(56, py - 34, 28, 34, 8);
      ctx.fill();

      // Cobalt Visor
      ctx.fillStyle = '#3B82F6';
      ctx.beginPath();
      ctx.roundRect(66, py - 27, 15, 7, 3);
      ctx.fill();

      // Obstacles
      for (const o of e.obs) {
        ctx.fillStyle = o.isBug ? '#3B82F6' : '#EF4444';
        ctx.beginPath();
        ctx.roundRect(o.x, e.floor - o.h, o.w, o.h, 5);
        ctx.fill();
      }

      // Stars
      for (const s of e.stars) {
        ctx.fillStyle = '#BEF264';
        ctx.beginPath();
        ctx.arc(s.x, s.y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [best, jump]);

  return (
    <footer style={{ background: '#0B0B0D', color: '#F5F3EE' }}>
      {/* Top White / Surface Rounded Strip */}
      <div
        style={{
          background: 'var(--bg)',
          color: 'var(--ink)',
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
          borderTop: '1px solid var(--line)',
          position: 'relative',
          padding: '22px 0',
        }}
      >
        <div
          className="wrap"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--gray)' }}>
            © 2026 Vasanthan P <span style={{ color: 'var(--pink)', marginInline: 6 }}>✦</span> Designed &amp; built by{' '}
            <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>Vasanthan</strong>
          </p>

          <Link
            to="/resume"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: 13.5,
              fontWeight: 500,
              color: 'var(--ink)',
              textDecoration: 'none',
              borderBottom: '1px solid var(--pink)',
              paddingBottom: 2,
            }}
          >
            <FileText size={14} style={{ color: 'var(--pink)' }} /> View full resume
          </Link>
        </div>
      </div>

      {/* Dark Interactive Game Stage */}
      <div className="wrap" style={{ padding: '26px 0 34px', position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 12,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--serif)',
                fontStyle: 'italic',
                fontSize: 24,
                lineHeight: 1.1,
                color: '#fff',
              }}
            >
              Vasanthan&apos;s Bug Run
            </div>
            <div className="mono" style={{ fontSize: 10, color: '#8E8B84', marginTop: 4 }}>
              {statusMsg}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                padding: '5px 14px',
                borderRadius: 999,
                background: '#fff',
                color: '#141414',
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              Score {score}
            </span>
            <span
              style={{
                padding: '5px 14px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.22)',
                color: '#F5F3EE',
                fontSize: 12.5,
                fontWeight: 500,
              }}
            >
              Best {best}
            </span>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <canvas
            ref={canvasRef}
            tabIndex={0}
            onPointerDown={jump}
            aria-label="Vasanthan's Bug Run mini-game. Click or press Space to jump."
            style={{
              width: '100%',
              height: 175,
              display: 'block',
              borderRadius: 16,
              cursor: 'pointer',
              outline: 'none',
            }}
          />

          {gameState !== 'run' && (
            <button
              type="button"
              onClick={startGame}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '10px 22px',
                borderRadius: 999,
                border: 'none',
                background: '#fff',
                color: '#141414',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)',
              }}
            >
              {gameState === 'over' ? <RotateCcw size={14} /> : <Play size={14} fill="currentColor" />}
              {gameState === 'over' ? 'Play again' : 'Play'}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
