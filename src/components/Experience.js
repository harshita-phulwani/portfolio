import { Reveal, SectionTitle } from './Reveal';

const experiences = [
  {
    role: 'Cloud & AI Application Developer',
    company: 'Tata Consultancy Services',
    period: 'April 2025 — November 2026',
    color: 'var(--accent)',
    bullets: [
      'Created twin IDE extensions (Visual Studio + VS Code) that don’t just sit pretty — they track how AI actually gets used in real codebases.',
      'Wired up a full-stack telemetry engine — C#/JS → Azure Functions (Python) → SQL Server → Streamlit — turning developer behavior into clean, usable insights.',
      'Built a smart 90-day data retention system so telemetry stays fresh, relevant, and doesn’t turn into digital clutter.',
      'Took ownership beyond code — cleaned up JIRA chaos, improved structure, and handled HyperCare during a live architecture migration (yes, with real clients watching).',
      'Thrives under pressure — rapid prototyping in action: shipped a working LLM-powered solution in 4 hours using Ollama, Gemini, GPT & Sonnet.',
      'Built from scratch — delivered a full Java-based Hospital Management System during an intensive training sprint.'
    ],
    stack: ['Python', 'FastAPI', 'Azure ', 'SQL Server', 'Streamlit', 'Java','C#', 'JavaScript', 'LLMs'],
  },
  {
    role: 'Software Engineer',
    company: 'BlueMango Labs',
    period: 'January 2024 — December 2024',
    color: 'var(--accent2)',
    bullets: [
      'Delivered a low-latency live-streaming pipeline on LiveKit that handled concurrent viewers at peak load, and made audio and video calls more reliable.',
      'Integrated REST APIs and a message broker with the app data layer, improving throughput during peak traffic.',
      'Automated iOS and Android build distribution with Fastlane CI/CD, removing manual handoffs for QA.',
    ],
    stack: ['LiveKit', 'REST APIs', 'Message Broker', 'Fastlane', 'CI/CD', 'iOS', 'Android'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionTitle tag="experience">Where I've built things</SectionTitle>

        {experiences.map((exp, i) => (
          <Reveal key={i} className="exp-card" style={{
            border: '1px solid var(--border)',
            borderRadius: 12,
            background: 'var(--surface)',
            marginTop: 48,
          }}>
            {/* Tag */}
            {exp.tag && <span style={{
              position: 'absolute', top: -12, right: 32,
              background: exp.color, color: 'var(--navy)',
              fontFamily: 'var(--font-body)', fontSize: 10,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              padding: '4px 14px', borderRadius: 2,
            }}>{exp.tag}</span>}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{exp.role}</h3>
                <div style={{ color: exp.color, fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.05em' }}>{exp.company}</div>
              </div>
              <div style={{ color: 'var(--text-dimmer)', fontSize: 12, letterSpacing: '0.08em', fontFamily: 'var(--font-body)', paddingTop: 4 }}>{exp.period}</div>
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {exp.bullets.map((b, j) => (
                <li key={j} className="body-text" style={{ display: 'flex', gap: 12, color: 'var(--text-dim)', lineHeight: 1.7 }}>
                  <span style={{ color: exp.color, flexShrink: 0, marginTop: 2 }}>◆</span>
                  {b}
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {exp.stack.map(s => (
                <span key={s} className="stack-tag" style={{
                  padding: '4px 12px', borderRadius: 2,
                  border: '1px solid var(--border)',
                  color: 'var(--text-dimmer)', fontSize: 11,
                  letterSpacing: '0.08em', fontFamily: 'var(--font-body)',
                  background: 'transparent',
                }}>{s}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

