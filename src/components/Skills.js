import { useEffect, useRef, useState } from 'react';
import { SectionLabel, sectionTitle } from './Experience';

const skillGroups = [
  {
    label: 'Core Programming',
    color: '#7b6ef6',
    skills: ['Python', 'Java','JavaScript', 'React JS','SQL', 'NoSQL', 'C#', 'OOP', 'Data Structures & Algorithms'],
  },
  {
    label: 'AI & LLMs',
    color: '#e85d8a',
    skills: ['OpenAI GPT-4', 'GitHub Copilot', 'Claude Sonnet', 'Gemini', 'Ollama','Hugging Face', 'LLM Prompt Engineering', 'Machine Learning', 'Computer Vision'],
  },
  {
    label: 'Cloud & Databases',
    color: '#38e2c5',
    skills: ['Azure', 'AWS', 'SQL Server', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    label: 'Developer Tools',
    color: '#f0a040',
    skills: ['GitHub', 'Git', 'Postman', 'JIRA', 'VS Code', 'Visual Studio', 'Streamlit'],
  },
];

const certifications = [
  { 
    name: 'Azure AI Engineer Associate', 
    issuer: 'Microsoft', 
    status: 'Active',
    color: '#0078d4',
    logo: 'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12z',
    link: 'https://drive.google.com/file/d/1x5XwHHPiwO4EHQMjtbPt2mXuR6rmFpA7/view?usp=drive_link'
  },
  { 
    name: 'Azure DevOps Engineer Expert', 
    issuer: 'Microsoft', 
    status: 'Active',
    color: '#0078d4',
    logo: 'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12z',
    link: 'https://drive.google.com/file/d/1hr7fYUjH3M2-w_LH6-1Ml3DfzmYfZ2H-/view?usp=drive_link'
  },
  { 
    name: 'Azure Data Scientist Associate', 
    issuer: 'Microsoft', 
    status: 'Active',
    color: '#0078d4',
    logo: 'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12z',
    link: 'https://drive.google.com/file/d/1CPtYTtnkyc2vm0GqIuaP2Buw1nYG7sTM/view?usp=drive_link'
  },
  { 
    name: 'Machine Learning with Python', 
    issuer: 'IBM Professional Certification', 
    status: 'Active',
    color: '#0f62fe',
    logo: 'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12z',
    link: 'https://drive.google.com/file/d/10gZdf7MVYBx2mhQwgfnwzdK8pSenrK76/view?usp=drive_link'
  },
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

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section id="skills" style={{ padding: '120px 72px', position: 'relative' }}>
      <style>{`
        .skill-pill { transition: all 0.2s; }
        .skill-pill:hover { transform: translateY(-2px); }
      `}</style>

      <div ref={ref} style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionLabel label="Skills" inView={inView} />
        <h2 style={{ ...sectionTitle, marginBottom: 60 }}>My toolkit</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 64 }}>
          {skillGroups.map((group, i) => (
            <div key={i} style={{
              padding: '32px',
              border: '1px solid var(--border2)',
              borderRadius: 12,
              background: 'var(--surface)',
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(20px)',
              transition: `opacity 0.6s ease ${0.1 * i}s, transform 0.6s ease ${0.1 * i}s`,
            }}>
              <div style={{
                fontFamily: 'var(--font-body)', fontSize: 10,
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: group.color, marginBottom: 20,
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <span style={{ display: 'inline-block', width: 16, height: 1.5, background: group.color }} />
                {group.label}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.skills.map(s => (
                  <span key={s} className="skill-pill" style={{
                    padding: '6px 14px',
                    fontSize: 12,
                    fontFamily: 'var(--font-body)',
                    borderRadius: 4,
                    background: `rgba(${group.color === '#7b6ef6' ? '123,110,246' : group.color === '#e85d8a' ? '232,93,138' : group.color === '#38e2c5' ? '56,226,197' : '240,160,64'},0.08)`,
                    border: `1px solid rgba(${group.color === '#7b6ef6' ? '123,110,246' : group.color === '#e85d8a' ? '232,93,138' : group.color === '#38e2c5' ? '56,226,197' : '240,160,64'},0.2)`,
                    color: 'var(--text-dim)',
                    letterSpacing: '0.04em',
                    display: 'inline-block',
                  }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div style={{
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.7s ease 0.5s',
        }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 11,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--text-dimmer)', marginBottom: 32,
          }}>Certifications & Credentials</div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {certifications.map((c, i) => (
              <div key={i} style={{
                position: 'relative',
                padding: '28px 24px',
                border: '1px solid rgba(123,110,246,0.2)',
                borderRadius: 12,
                background: 'linear-gradient(135deg, rgba(123,110,246,0.04) 0%, rgba(232,93,138,0.02) 100%)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                overflow: 'hidden',
              }}
              onClick={() => { if (c.link) window.open(c.link, '_blank'); }}
              tabIndex={0}
              role="link"
              onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && c.link) window.open(c.link, '_blank'); }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = c.color;
                e.currentTarget.style.background = `linear-gradient(135deg, rgba(${c.color === '#0078d4' ? '0,120,212' : '15,98,254'},0.08) 0%, rgba(232,93,138,0.03) 100%)`;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = `0 12px 24px rgba(${c.color === '#0078d4' ? '0,120,212' : '15,98,254'},0.15)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(123,110,246,0.2)';
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(123,110,246,0.04) 0%, rgba(232,93,138,0.02) 100%)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                {/* Background accent */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 100,
                  height: 100,
                  background: `radial-gradient(circle, ${c.color}15 0%, transparent 70%)`,
                  borderRadius: '50%',
                  pointerEvents: 'none',
                }} />
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                  {/* Logo Badge */}
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: 12,
                    background: `${c.color}15`,
                    border: `2px solid ${c.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                    fontSize: 28,
                  }}>
                    {c.issuer.includes('Microsoft') ? '🔷' : c.issuer.includes('IBM') ? '🟦' : '⭐'}
                  </div>
                  
                  {/* Content */}
                  <div style={{ marginBottom: 16 }}>
                    <h4 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 15,
                      fontWeight: 600,
                      marginBottom: 8,
                      color: 'var(--text)',
                      lineHeight: 1.3,
                    }}>
                      {c.name}
                    </h4>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 12,
                      color: 'var(--text-dimmer)',
                      margin: 0,
                      lineHeight: 1.4,
                    }}>
                      {c.issuer}
                    </p>
                  </div>
                  
                  {/* Status Badge */}
                  <div style={{
                    display: 'inline-block',
                    padding: '4px 10px',
                    borderRadius: 4,
                    background: `${c.color}20`,
                    border: `1px solid ${c.color}40`,
                    fontSize: 10,
                    fontFamily: 'var(--font-body)',
                    color: c.color,
                    fontWeight: 500,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}>
                    {c.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
