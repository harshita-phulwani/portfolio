import { useEffect, useRef, useState } from 'react';

const roles = ['AI Engineer', 'Cloud Application Developer','Problem Solver', 'Tech Enthusiast'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showScroll, setShowScroll] = useState(true); // Track scroll visibility
  const canvasRef = useRef(null);

  // Canvas and Particles Logic
  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const fit = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    fit();

    // Fewer particles on small screens: less clutter and less work for phones.
    const count = Math.min(60, Math.round((canvas.width * canvas.height) / 12000));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    let animId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(45,212,191,${p.alpha})`;
        ctx.fill();
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(167,139,250,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      if (!still) animId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      fit();
      if (still) draw();
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Typewriter effect
  useEffect(() => {
    const target = roles[roleIdx];
    let timeout;
    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((roleIdx + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  // Scroll Visibility Logic
  useEffect(() => {
    const handleScroll = () => {
      // Hide if user scrolls down more than 50px
      if (window.scrollY > 50) {
        setShowScroll(false);
      } else {
        setShowScroll(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="why-me" className="hero">
      <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }} />

      {/* Gradient orbs */}
      <div style={{
        position: 'absolute', top: '15%', right: '10%',
        width: 400, height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(45,212,191,0.12) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'pulse 6s ease-in-out infinite',
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', left: '5%',
        width: 300, height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'pulse 8s ease-in-out infinite reverse',
        zIndex: 0,
      }} />

      <style>{`
        @keyframes pulse { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .hero-line { animation: fadeUp 0.8s ease forwards; opacity: 0; }
      `}</style>

      <div className="hero-content">
        <div className="hero-line" style={{ animationDelay: '0.1s', marginBottom: 16 }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            border: '1px solid rgba(45,212,191,0.45)',
            padding: '4px 12px',
            borderRadius: 2,
          }}>Available for opportunities</span>
        </div>

        <div className="hero-line" style={{ animationDelay: '0.25s', marginBottom: 8 }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: '-0.04em',
            color: 'var(--text)',
          }}>
            Harshita
            <br />
            <span style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontWeight: 400,
              background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Phulwani</span>
          </h1>
        </div>

        <div className="hero-line" style={{ animationDelay: '0.4s', marginBottom: 28, height: 40, display: 'flex', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, color: 'var(--text-dim)' }}>
            {displayed}
            <span style={{ animation: 'blink 1s infinite', color: 'var(--accent)' }}>|</span>
          </span>
        </div>

        <div className="hero-line" style={{ animationDelay: '0.55s', marginBottom: 40, maxWidth: 560 }}>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text-dim)' }}>
            Code meets intelligence. Ideas meet execution.
I design AI that solves, scales, and stands out.
Fast learner, faster builder, always experimenting.
If you want innovation — you’re looking at it.
          </p>
        </div>
      </div>

      {/* Scroll hint with fade out transition */}
      <div className="scroll-hint" style={{
        position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        color: 'var(--text-dimmer)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
        zIndex: 1,
        transition: 'opacity 0.6s ease, visibility 0.6s ease',
        opacity: showScroll ? 1 : 0,
        visibility: showScroll ? 'visible' : 'hidden',
        pointerEvents: 'none'
      }}>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, transparent, var(--accent))', animation: 'pulse 2s infinite' }} />
        scroll
      </div>
    </section>
  );
}