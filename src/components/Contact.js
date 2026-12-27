import { useEffect, useRef, useState } from 'react';
import { SectionLabel, sectionTitle } from './Experience';
import { useContent } from '../content';

// Minimal SVG Icons as Components for a clean "Outline" look
const IconMail = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);

const IconLinkedin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const IconGithub = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const IconDrive = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 17H2L12 2l10 15z"/><path d="m11 17-5.5-9.5"/><path d="m18.5 17-5.5-9.5"/></svg>
);

const links = [
  { label: 'Email', value: 'phulwaniharshi@gmail.com', href: 'mailto:phulwaniharshi@gmail.com', icon: <IconMail /> },
  { label: 'LinkedIn', value: 'linkedin.com/in/harshita-phulwani', href: 'https://www.linkedin.com/in/harshita-phulwani', icon: <IconLinkedin /> },
  { label: 'GitHub', value: 'github.com/harshita-phulwani', href: 'https://github.com/harshita-phulwani', icon: <IconGithub /> },
  { label: 'Resume', value: 'Download Resume', icon: <IconDrive /> },
];

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

export default function Contact() {
  const { resumeUrl } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section id="contact" style={{ padding: '120px 72px 80px', position: 'relative', overflow: 'hidden' }}>
      <style>{`
        @keyframes rotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        .contact-link { transition: all 0.25s ease; color: var(--text); }
        .contact-link:hover { transform: translateY(-4px) !important; border-color: rgba(45,212,191,0.55) !important; background: rgba(45,212,191,0.08) !important; color: #2DD4BF; }
      `}</style>

      {/* Decorative rotating ring */}
      <div style={{
        position: 'absolute', right: -120, top: '50%', transform: 'translateY(-50%)',
        width: 500, height: 500,
        borderRadius: '50%',
        border: '1px solid rgba(45,212,191,0.18)',
        animation: 'rotate 30s linear infinite',
      }}>
        <div style={{
          position: 'absolute', top: '10%', left: '50%',
          width: 6, height: 6, borderRadius: '50%',
          background: 'var(--accent)', marginLeft: -3,
        }} />
      </div>
      
      <div style={{
        position: 'absolute', right: -60, top: '50%', transform: 'translateY(-50%)',
        width: 350, height: 350,
        borderRadius: '50%',
        border: '1px solid rgba(167,139,250,0.18)',
        animation: 'rotate 20s linear infinite reverse',
      }} />

      <div ref={ref} style={{ maxWidth: 700, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <SectionLabel label="Contact" inView={inView} />
        <h2 style={{ ...sectionTitle, marginBottom: 16 }}>Let's build something great</h2>
        <p style={{
          color: 'var(--text-dim)', fontSize: 15, marginBottom: 60,
          lineHeight: 1.8, maxWidth: 500,
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.6s ease 0.2s',
        }}>
          If it’s AI, systems, or cool tech — I’m in.
You know where to find me!
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 16,
          marginBottom: 60,
          alignItems: 'center',
          gridTemplateRows: 'auto auto',
        }}>
          {links.map((l, i) => (
            <a key={i} href={l.href || resumeUrl} target={l.href?.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer"
              className="contact-link"
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '20px 24px',
                border: '1px solid var(--border2)',
                borderRadius: 8,
                background: 'var(--surface)',
                textDecoration: 'none',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.6s ease ${0.1 * i + 0.3}s, transform 0.6s ease ${0.1 * i + 0.3}s, border-color 0.25s, background 0.25s`,
                height: '100%',
                width: '100%',
                boxSizing: 'border-box',
              }}>
              <span style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'inherit' 
              }}>
                {l.icon}
              </span>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-dimmer)', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: 3 }}>{l.label}</div>
                <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: 'var(--font-body)' }}>{l.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          borderTop: '1px solid var(--border2)',
          paddingTop: 32,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.6s ease 0.7s',
        }}>
          <span style={{ color: 'var(--text-dimmer)', fontSize: 14, fontFamily: 'var(--font-body)' }}>
Curious? Reach out.          </span>
          <span style={{ color: 'var(--text-dimmer)', fontSize: 10, fontFamily: 'var(--font-body)' }}>
            © 2026 Harshita Phulwani
          </span>
        </div>
      </div>
    </section>
  );
}