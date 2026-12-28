import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Send, Sparkles, X } from 'lucide-react';
import { ASK_FAQ } from '../data/portfolio';

const getSmartReply = (query) => {
  const q = query.toLowerCase();
  if (q.includes('stack') || q.includes('skill') || q.includes('tech') || q.includes('react') || q.includes('node')) {
    return ASK_FAQ[0].a;
  }
  if (q.includes('experience') || q.includes('work') || q.includes('nb media') || q.includes('dot com') || q.includes('intern')) {
    return ASK_FAQ[1].a;
  }
  if (q.includes('hire') || q.includes('job') || q.includes('relocate') || q.includes('open') || q.includes('role')) {
    return ASK_FAQ[2].a;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('linkedin')) {
    return ASK_FAQ[3].a;
  }
  return 'Vasanthan P is a Full Stack Developer (MCA 2026) with experience at NB Media Tech & Dot Com Infoway, skilled in React, Next.js, TypeScript, Node.js, Fastify, Redis, Docker & AI. Reach him at kumarvasanthan26@gmail.com or +91 93604 32457!';
};

const AskFloatingButton = ({ onClick }) => (
  <div
    style={{
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 450,
    }}
  >
    {/* Expanding Attention Radar Ring */}
    <motion.span
      aria-hidden="true"
      animate={{ scale: [1, 1.32, 1.45], opacity: [0.55, 0.2, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        inset: -3,
        borderRadius: 999,
        border: '2px solid var(--pink)',
        pointerEvents: 'none',
      }}
    />

    {/* Soft Ambient Glow */}
    <motion.span
      aria-hidden="true"
      animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.96, 1.05, 0.96] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        inset: -6,
        borderRadius: 999,
        background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
        filter: 'blur(14px)',
        pointerEvents: 'none',
      }}
    />

    <motion.button
      type="button"
      onClick={onClick}
      data-cursor="Ask"
      aria-label="Open Ask AI assistant"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [0, -4, 0] }}
      whileHover={{ scale: 1.06, y: -4 }}
      whileTap={{ scale: 0.96 }}
      transition={{
        opacity: { duration: 0.35 },
        y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
      }}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 18px 10px 12px',
        borderRadius: 999,
        border: '1.5px solid rgba(255, 255, 255, 0.22)',
        background: 'linear-gradient(135deg, #111114 0%, #1E293B 100%)',
        color: '#FFFFFF',
        boxShadow: '0 14px 36px rgba(37, 99, 235, 0.38)',
        cursor: 'pointer',
        fontSize: 14,
        fontWeight: 600,
      }}
    >
      {/* Animated Mascot SVG */}
      <motion.span
        aria-hidden="true"
        animate={{ rotate: [0, -6, 6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ display: 'inline-flex', width: 28, height: 28 }}
      >
        <svg viewBox="0 0 36 36" width="28" height="28">
          <path d="M8 15 L10 5 L16 11 Z" fill="#2563EB" />
          <path d="M28 15 L26 5 L20 11 Z" fill="#2563EB" />
          <circle cx="18" cy="20" r="11" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.4" />
          <motion.ellipse
            cx="14"
            cy="19.5"
            rx="1.8"
            ry="2.1"
            fill="#38BDF8"
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
            style={{ transformOrigin: '14px 19.5px' }}
          />
          <motion.ellipse
            cx="22"
            cy="19.5"
            rx="1.8"
            ry="2.1"
            fill="#38BDF8"
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
            style={{ transformOrigin: '22px 19.5px' }}
          />
          <polygon points="18,22.5 16.5,24.2 19.5,24.2" fill="#BEF264" />
        </svg>
      </motion.span>

      <span>Ask AI</span>

      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#BEF264',
          boxShadow: '0 0 8px #BEF264',
        }}
      />
    </motion.button>
  </div>
);

const AskDrawer = ({ open, onClose, onOpen }) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! I'm Vasanthan's portfolio assistant. Pick a quick question below or type your own.",
    },
  ]);
  const [input, setInput] = useState('');

  const sendQuestion = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getSmartReply(trimmed);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'assistant', text: reply }]);
    setInput('');
  };

  return (
    <>
      {!open && <AskFloatingButton onClick={onOpen} />}
      <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.35)',
              backdropFilter: 'blur(4px)',
              zIndex: 500,
            }}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Ask about Vasanthan"
            style={{
              position: 'fixed',
              top: 12,
              right: 12,
              bottom: 12,
              width: 'min(420px, calc(100vw - 24px))',
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: 24,
              zIndex: 501,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.2)',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '18px 20px',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Sparkles size={17} style={{ color: 'var(--pink)' }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>Ask Vasanthan AI</div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--gray)' }}>
                    Quick Portfolio Q&amp;A
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Ask drawer"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: 'var(--bg)',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Quick Chips */}
            <div
              style={{
                padding: '12px 16px',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                background: 'var(--bg)',
              }}
            >
              {ASK_FAQ.map((item) => (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => sendQuestion(item.q)}
                  style={{
                    padding: '5px 11px',
                    borderRadius: 999,
                    border: '1px solid var(--line)',
                    background: 'var(--surface)',
                    fontSize: 12,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {item.q}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '86%',
                    padding: '10px 14px',
                    borderRadius: 16,
                    fontSize: 14,
                    lineHeight: 1.55,
                    background: msg.role === 'user' ? 'var(--ink)' : 'var(--bg)',
                    color: msg.role === 'user' ? 'var(--bg)' : 'var(--ink)',
                    border: msg.role === 'user' ? 'none' : '1px solid var(--line)',
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              style={{
                padding: 14,
                borderTop: '1px solid var(--line)',
                display: 'flex',
                gap: 8,
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, availability..."
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontSize: 14,
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                aria-label="Send question"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  border: 'none',
                  background: 'var(--pink)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Send size={15} />
              </button>
            </form>
          </motion.aside>
        </>
      )}
      </AnimatePresence>
    </>
  );
};

export default AskDrawer;
