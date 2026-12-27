import { useRef } from 'react';
import useInView from '../useInView';
import { SectionLabel, sectionTitle } from './Experience';
import { useContent } from '../content';

export default function Projects() {
  const { projects } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg2)' }}>
      <style>{`
        .proj-card { transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s; }
        .proj-link-container { transition: all 0.2s; display: flex; flex-wrap: wrap; gap: 16px; }
        /* With only a mouse, the links appear on hover. Everywhere else they are always visible. */
        @media (hover: hover) and (pointer: fine) {
          .proj-card:hover { transform: translateY(-6px) !important; }
          .proj-link-container { opacity: 0; }
          .proj-card:hover .proj-link-container, .proj-link-container:focus-within { opacity: 1; }
        }
        /* Laptops with a touchscreen */
        @media (any-pointer: coarse) { .proj-link-container { opacity: 1; } }
        .inner-link { text-decoration: none; }
        .inner-link:hover { text-decoration: underline; }
      `}</style>

      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionLabel label="Projects" inView={inView} />
        <h2 style={{ ...sectionTitle, marginBottom: 16 }}>Things I've shipped</h2>
        <p style={{ color: 'var(--text-dim)', fontSize: 14, marginBottom: 60, maxWidth: 480 }}>
          A collection of projects across AI, computer vision, and tooling — from hackathon sprints to published research.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: 24,
        }}>
          {projects.map((p, i) => (
            <div
              key={i}
              className="proj-card card"
              style={{
                display: 'block',
                border: `1px solid ${p.highlight ? 'rgba(45,212,191,0.38)' : 'var(--border2)'}`,
                borderRadius: 12,
                background: p.highlight ? 'linear-gradient(135deg, rgba(45,212,191,0.1), rgba(167,139,250,0.06))' : 'var(--surface)',
                boxShadow: p.highlight ? 'var(--glow)' : 'none',
                position: 'relative',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.6s ease ${0.1 * i}s, transform 0.6s ease ${0.1 * i}s`,
              }}
            >
              {p.badge && (
                <span style={{
                  position: 'absolute', top: -1, right: 24,
                  fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase',
                  padding: '4px 10px',
                  background: p.color,
                  color: 'var(--navy)',
                  fontFamily: 'var(--font-body)',
                  borderRadius: '0 0 4px 4px',
                }}>{p.badge}</span>
              )}

              <div style={{ width: 32, height: 2, background: p.color, borderRadius: 1, marginBottom: 20 }} />

              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700,
                marginBottom: 4, color: 'var(--text)',
              }}>{p.title}</h3>
              
              <div style={{ fontSize: 11, color: p.color, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14, fontFamily: 'var(--font-body)' }}>
                {p.subtitle}
              </div>
              
              <p className="body-text" style={{ color: 'var(--text-dim)', lineHeight: 1.7, marginBottom: 20 }}>{p.description}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
                {(p.tags || []).map(t => (
                  <span key={t} style={{
                    fontSize: 10, padding: '3px 10px',
                    border: `1px solid rgba(${p.color === '#2DD4BF' ? '45,212,191' : '167,139,250'},0.22)`,
                    color: 'var(--text-dimmer)',
                    borderRadius: 2,
                    fontFamily: 'var(--font-body)',
                    letterSpacing: '0.06em',
                  }}>{t}</span>
                ))}
              </div>

              <div className="proj-link-container" style={{
                fontSize: 11, letterSpacing: '0.1em',
                textTransform: 'uppercase', fontFamily: 'var(--font-body)',
              }}>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="inner-link" style={{ color: p.color }}>
                    GitHub →
                  </a>
                )}
                {p.paperLink && (
                  <a href={p.paperLink} target="_blank" rel="noreferrer" className="inner-link" style={{ color: p.color }}>
                    Research Paper →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}