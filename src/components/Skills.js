import { Reveal, SectionTitle } from './Reveal';
import { useContent } from '../content';

const skillGroups = [
  {
    label: 'Core Programming',
    color: 'var(--teal-rgb)',
    skills: ['Python', 'Java','JavaScript', 'React JS','SQL', 'NoSQL', 'C#', 'OOP', 'Data Structures & Algorithms'],
  },
  {
    label: 'AI & LLMs',
    color: 'var(--violet-rgb)',
    skills: ['OpenAI GPT-4', 'GitHub Copilot', 'Claude Sonnet', 'Gemini', 'Ollama','Hugging Face', 'LLM Prompt Engineering', 'Machine Learning', 'Computer Vision'],
  },
  {
    label: 'Cloud & Databases',
    color: 'var(--teal-rgb)',
    skills: ['Azure', 'AWS', 'SQL Server', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    label: 'Developer Tools',
    color: 'var(--violet-rgb)',
    skills: ['GitHub', 'Git', 'Postman', 'JIRA', 'VS Code', 'Visual Studio', 'Streamlit'],
  },
];

const rgb = (color) => (color === '#2DD4BF' ? 'var(--teal-rgb)' : 'var(--violet-rgb)');
const icon = (issuer) => (issuer.includes('Microsoft') ? '🔷' : issuer.includes('IBM') ? '🟦' : '⭐');

export default function Skills() {
  const { certifications } = useContent();

  return (
    <section id="skills" className="section">
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionTitle tag="skills">My toolkit</SectionTitle>

        <div className="skill-groups" style={{ margin: '60px 0 64px' }}>
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} className="skill-group card" delay={(i % 2) * 0.1} style={{ '--c': group.color }}>
              <h3>{group.label}</h3>
              <div className="skill-pills">
                {group.skills.map((s) => <span key={s}>{s}</span>)}
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="proj-heading clear" style={{ marginBottom: 32 }}>Certifications & Credentials</h3>
        <div className="cert-grid">
          {certifications.map((c, i) => {
            const proof = c.file || c.link;
            return (
              <Reveal
                key={`${c.issuer}:${c.name}`}
                as={proof ? 'a' : 'div'}
                {...(proof && { href: proof, target: '_blank', rel: 'noreferrer', 'data-see': 'certificate' })}
                className="cert-card"
                delay={(i % 3) * 0.08}
                style={{ '--c': rgb(c.color) }}
              >
                <span className="cert-icon" aria-hidden="true">{icon(c.issuer)}</span>
                <h4>{c.name}</h4>
                <p>{c.issuer}</p>
                <span className="cert-status">{c.status}</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
