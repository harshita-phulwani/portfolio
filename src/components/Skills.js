import { Reveal, SectionTitle } from './Reveal';
import { useContent } from '../content';

// Named after the four ability keys of a game; the last one is the strongest.
const skillGroups = [
  {
    label: 'Core Programming',
    slot: 'C',
    skills: ['Python', 'Java','JavaScript', 'React JS','SQL', 'NoSQL', 'C#', 'OOP', 'Data Structures & Algorithms'],
  },
  {
    label: 'Cloud & Databases',
    slot: 'Q',
    skills: ['Azure', 'AWS', 'SQL Server', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    label: 'Developer Tools',
    slot: 'E',
    skills: ['GitHub', 'Git', 'Postman', 'JIRA', 'VS Code', 'Visual Studio', 'Streamlit'],
  },
  {
    label: 'AI & LLMs',
    slot: 'X',
    skills: ['OpenAI GPT-4', 'GitHub Copilot', 'Claude Sonnet', 'Gemini', 'Ollama','Hugging Face', 'LLM Prompt Engineering', 'Machine Learning', 'Computer Vision'],
  },
];

// The letters on the emblem of each company
const short = (issuer) => (/amazon|aws/i.test(issuer) ? 'AWS' : /microsoft/i.test(issuer) ? 'MS' : issuer.slice(0, 3).toUpperCase());

export default function Skills() {
  const { certifications } = useContent();

  return (
    <section id="skills" className="section tone-red">
      <div className="wide">
        <SectionTitle tag="Abilities" ghost="Skills">My toolkit</SectionTitle>

        <div className="slots">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} className={`slot panel tone-dark${group.slot === 'X' ? ' ultimate' : ''}`} delay={i * 0.09} data-scroll>
              <span className="slot-key" aria-hidden="true">{group.slot}</span>
              <h3>{group.label}</h3>
              <div className="tags">{group.skills.map((s) => <span key={s}>{s}</span>)}</div>
            </Reveal>
          ))}
        </div>

        <h3 className="sub-title">Certifications & Credentials</h3>
        <div className="certs">
          {certifications.map((c, i) => {
            const proof = c.file || c.link;
            return (
              <Reveal
                key={`${c.issuer}:${c.name}`}
                as={proof ? 'a' : 'div'}
                {...(proof && { href: proof, target: '_blank', rel: 'noreferrer', 'data-see': 'certificate' })}
                className="cert panel tone-dark"
                delay={(i % 4) * 0.07}
              >
                <span className="crest" aria-hidden="true"><b>{short(c.issuer)}</b></span>
                <span>
                  <h4>{c.name}</h4>
                  <span className="cert-meta">{c.issuer}<em>{c.status}</em></span>
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
