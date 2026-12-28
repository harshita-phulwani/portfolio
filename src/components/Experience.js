import { Reveal, SectionTitle } from './Reveal';

const experiences = [
  {
    role: 'Cloud & AI Application Developer',
    company: 'Tata Consultancy Services',
    period: 'April 2025 — November 2026',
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
      <div className="wide">
        <SectionTitle tag="Match history" ghost="Experience">Where I've built things</SectionTitle>

        {experiences.map((exp) => (
          <Reveal key={exp.company} className="match panel">
            <header>
              <h3>{exp.role}</h3>
              <p>{exp.company}</p>
              <time>{exp.period}</time>
            </header>
            <div className="match-body">
              <ul>{exp.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              <h4>Loadout</h4>
              <div className="tags">{exp.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
