import { Reveal, SectionTitle } from './Reveal';
import Sigil from './Sigil';

const education = [
  {
    degree: 'B.Tech in Computer Science',
    institution: 'ABES Institute of Technology, Ghaziabad',
    board: 'AKTU',
    period: '2020 — 2024',
    cgpa: '7.54',
  },
  {
    degree: '12th Grade — CBSE',
    institution: 'Mahatma Hansraj Modern School',
    board: 'Jhansi, Uttar Pradesh',
    period: '2019 — 2021',
  },
  {
    degree: '10th Grade — ICSE',
    institution: "St. Francis Convent Inter College",
    board: 'Jhansi, Uttar Pradesh',
    period: '— 2019',
  },
];

const leadership = [
  { role: 'Head of Management Team', context: 'Intercollege Cultural Fest' },
  { role: 'Team Lead', context: 'Final Year Major Project' },
  { role: 'Head Organizer', context: 'NAAC Cultural Event' },
  { role: 'Technical Volunteer', context: 'College Council' },
];

// One more chevron for every step up
const Rank = ({ level }) => (
  <svg className="rank" viewBox="0 0 40 40" aria-hidden="true">
    {Array.from({ length: level }, (_, i) => {
      const y = 20 + (level - 1) * 5 - i * 10;
      return <path key={i} d={`M4 ${y + 4} 20 ${y - 7} 36 ${y + 4}v7L20 ${y} 4 ${y + 11}z`} />;
    })}
  </svg>
);

export default function Education() {
  return (
    <section id="education" className="section tone-flip">
      <div className="wide">
        <SectionTitle tag="Rank progression" ghost="Education">Background & Impact</SectionTitle>

        <div className="columns">
          <div>
            <h3 className="sub-title">Education</h3>
            {education.map((edu, i) => (
              <Reveal key={edu.degree} className="step panel" delay={i * 0.08}>
                <Rank level={education.length - i} />
                <div>
                  <h4>{edu.degree}</h4>
                  <p>{edu.institution}</p>
                  <small>{edu.board}</small>
                </div>
              </Reveal>
            ))}
          </div>
          <div>
            <h3 className="sub-title">Leadership</h3>
            {leadership.map((l, i) => (
              <Reveal key={l.role} className="step panel" delay={i * 0.08}>
                <Sigil name={l.role} />
                <div>
                  <h4>{l.role}</h4>
                  <p>{l.context}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
