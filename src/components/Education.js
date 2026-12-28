import { Reveal, SectionTitle } from './Reveal';

const education = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'ABES Institute of Technology, Ghaziabad',
    board: 'AKTU',
    period: '2020 — 2024',
    cgpa: '7.54',
    color: 'var(--accent)',
    icon: '🎓',
  },
  {
    degree: '12th Grade — CBSE',
    institution: 'Mahatma Hansraj Modern School',
    board: 'Jhansi, Uttar Pradesh',
    period: '2019 — 2021',
    color: 'var(--accent2)',
    icon: '📚',
  },
  {
    degree: '10th Grade — ICSE',
    institution: "St. Francis Convent Inter College",
    board: 'Jhansi, Uttar Pradesh',
    period: '— 2019',
    color: 'var(--accent)',
    icon: '🏫',
  },
];

const leadership = [
  { role: 'Head of Management Team', context: 'Intercollege Cultural Fest', icon: '🎪' },
  { role: 'Team Lead', context: 'Final Year Major Project', icon: '⚡' },
  { role: 'Head Organizer', context: 'NAAC Cultural Event', icon: '🏆' },
  { role: 'Technical Volunteer', context: 'College Council', icon: '💻' },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionTitle tag="education and leadership">Background & Impact</SectionTitle>

        <div className="education-columns" style={{ marginTop: 60 }}>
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
                opacity: 0.4,
              }} />

              {education.map((edu, i) => (
                <div key={i} style={{ position: 'relative', marginBottom: 36 }}>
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

                  <Reveal style={{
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
                  </Reveal>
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
                <Reveal key={i} delay={i * 0.08} style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '20px 24px',
                  border: '1px solid var(--border2)',
                  borderRadius: 8,
                  background: 'var(--surface)',
                }}>
                  <span style={{ fontSize: 20 }}>{l.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700 }}>{l.role}</div>
                    <div style={{ color: 'var(--text-dimmer)', fontSize: 12, fontFamily: 'var(--font-body)' }}>{l.context}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
