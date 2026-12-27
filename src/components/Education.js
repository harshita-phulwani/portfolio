import { useEffect, useRef, useState } from 'react';
import { SectionLabel, sectionTitle } from './Experience';

const education = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'ABES Institute of Technology, Ghaziabad',
    board: 'AKTU',
    period: '2021 — 2025',
    cgpa: '7.54',
    color: '#2DD4BF',
    icon: '🎓',
  },
  {
    degree: '12th Grade — CBSE',
    institution: 'Mahatma Hansraj Modern School',
    board: 'Jhansi, Uttar Pradesh',
    period: '2019 — 2021',
    color: '#A78BFA',
    icon: '📚',
  },
  {
    degree: '10th Grade — ICSE',
    institution: "St. Francis Convent Inter College",
    board: 'Jhansi, Uttar Pradesh',
    period: '— 2019',
    color: '#2DD4BF',
    icon: '🏫',
  },
];

const leadership = [
  { role: 'Head of Management Team', context: 'Intercollege Cultural Fest', icon: '🎪' },
  { role: 'Team Lead', context: 'Final Year Major Project', icon: '⚡' },
  { role: 'Head Organizer', context: 'NAAC Cultural Event', icon: '🏆' },
  { role: 'Technical Volunteer', context: 'College Council', icon: '💻' },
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

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section id="education" style={{ padding: '120px 72px', background: 'var(--bg2)', position: 'relative' }}>
      <div ref={ref} style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionLabel label="Education & Leadership" inView={inView} />
        <h2 style={{ ...sectionTitle, marginBottom: 60 }}>Background & Impact</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          {/* Education timeline */}
          <div>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 10,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--text-dimmer)', marginBottom: 28,
            }}>Education</div>

            <div style={{ position: 'relative', paddingLeft: 32 }}>
              {/* Timeline line */}
              <div style={{
                position: 'absolute', left: 7, top: 12, bottom: 12,
                width: 1, background: 'linear-gradient(to bottom, var(--accent), var(--accent2), var(--accent))',
                opacity: inView ? 0.4 : 0,
                transition: 'opacity 0.8s ease 0.3s',
              }} />

              {education.map((edu, i) => (
                <div key={i} style={{
                  position: 'relative', marginBottom: 36,
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateX(-20px)',
                  transition: `opacity 0.6s ease ${0.2 + i * 0.15}s, transform 0.6s ease ${0.2 + i * 0.15}s`,
                }}>
                  {/* Dot */}
                  <div style={{
                    position: 'absolute', left: -32, top: 4,
                    width: 14, height: 14, borderRadius: '50%',
                    border: `2px solid ${edu.color}`,
                    background: 'var(--bg2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: edu.color }} />
                  </div>

                  <div style={{
                    padding: '20px 24px',
                    border: '1px solid var(--border2)',
                    borderRadius: 8,
                    background: 'var(--surface)',
                  }}>
                    <div style={{ fontSize: 16, fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4 }}>{edu.degree}</div>
                    <div style={{ color: edu.color, fontSize: 12, fontFamily: 'var(--font-body)', marginBottom: 2 }}>{edu.institution}</div>
                    <div style={{ color: 'var(--text-dimmer)', fontSize: 11, fontFamily: 'var(--font-body)' }}>
                      <span>{edu.board}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership */}
          <div>
            <div style={{
              fontFamily: 'var(--font-body)', fontSize: 10,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--text-dimmer)', marginBottom: 28,
            }}>Leadership</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {leadership.map((l, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '20px 24px',
                  border: '1px solid var(--border2)',
                  borderRadius: 8,
                  background: 'var(--surface)',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateX(20px)',
                  transition: `opacity 0.6s ease ${0.3 + i * 0.12}s, transform 0.6s ease ${0.3 + i * 0.12}s`,
                }}>
                  <span style={{ fontSize: 20 }}>{l.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700 }}>{l.role}</div>
                    <div style={{ color: 'var(--text-dimmer)', fontSize: 12, fontFamily: 'var(--font-body)' }}>{l.context}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
