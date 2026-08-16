import { useEffect, useRef, useState } from 'react';
import { SectionLabel, sectionTitle } from './Experience';

const projects = [
  {
    title: 'DiagNail',
    subtitle: 'AI-Powered Healthcare Diagnostics',
    description: 'Published international research paper detailing non-invasive disease detection using Deep Learning & Computer Vision. Achieved 97.02% accuracy detecting clinical indicators for Melanoma and Kidney disorders.',
    tags: ['Deep Learning', 'Computer Vision', 'Python', 'Healthcare AI'],
    link: 'https://github.com/harshita-phulwani/DiagNail',
    // Added the research paper link here
    paperLink: 'https://catalog.lib.kyushu-u.ac.jp/opac_detail_md/?lang=1&amode=MD100000&bibid=7326956',
    highlight: true,
    color: '#7b6ef6',
    badge: 'Research Paper',
  },
  {
    title: 'Inclusive Intelligence',
    subtitle: 'AI Feedback Analyzer',
    description: 'Engineered a rapid prototype in a 4-hour TCS Hackathon sprint — Claude Sonnet AI pipeline for toxicity filtering and demographic signal tagging in large-scale product feedback.',
    tags: ['Claude Sonnet', 'FastAPI', 'React', 'NLP'],
    link: '#',
    color: '#e85d8a',
    badge: 'Hackathon Runner-Up',
  },
  {
    title: 'Face Detection',
    subtitle: 'Real-Time CV System',
    description: 'Real-time face detection system built with OpenCV and Python, enabling fast and accurate identification across live video streams.',
    tags: ['OpenCV', 'Python', 'Computer Vision'],
    link: 'https://github.com/harshita-phulwani/FaceDetection',
    color: '#38e2c5',
  },
  {
    title: 'Cars & Pedestrian Detection',
    subtitle: 'Object Detection Pipeline',
    description: 'OpenCV-based detection pipeline for identifying vehicles and pedestrians in real-time — useful for smart traffic and safety systems.',
    tags: ['OpenCV', 'Python', 'Object Detection'],
    link: 'https://github.com/harshita-phulwani/OpenCV',
    color: '#f0a040',
  },
  {
    title: 'Sorting Visualizer',
    subtitle: 'Algorithm Animation Tool',
    description: 'Interactive visualization tool animating various sorting algorithms in real-time, making complex CS concepts visually intuitive.',
    tags: ['JavaScript', 'React', 'Algorithms'],
    link: 'https://github.com/harshita-phulwani/Sorting-Visualizer',
    color: '#7b6ef6',
  },
  {
    title: 'YouTube Summarizer',
    subtitle: 'AI Content Distiller',
    description: 'AI-powered tool that fetches and summarizes YouTube video transcripts, saving time and helping users extract key insights quickly.',
    tags: ['Python', 'NLP', 'AI', 'API Integration'],
    link: 'https://github.com/harshita-phulwani/YoutubeSummarizer',
    color: '#e85d8a',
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

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section id="projects" style={{ padding: '120px 72px', background: 'var(--bg2)', position: 'relative' }}>
      <style>{`
        .proj-card { transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s; }
        .proj-card:hover { transform: translateY(-6px) !important; }
        .proj-link-container { transition: all 0.2s; opacity: 0; display: flex; gap: 16px; }
        .proj-card:hover .proj-link-container { opacity: 1 !important; }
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
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {projects.map((p, i) => (
            <div
              key={i}
              className="proj-card"
              style={{
                display: 'block',
                padding: '32px',
                border: `1px solid ${p.highlight ? 'rgba(123,110,246,0.3)' : 'var(--border2)'}`,
                borderRadius: 12,
                background: p.highlight ? 'linear-gradient(135deg, rgba(123,110,246,0.08), rgba(232,93,138,0.04))' : 'var(--surface)',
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
                  color: '#fff',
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
              
              <p style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.7, marginBottom: 20 }}>{p.description}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    fontSize: 10, padding: '3px 10px',
                    border: `1px solid rgba(${p.color === '#7b6ef6' ? '123,110,246' : p.color === '#e85d8a' ? '232,93,138' : '56,226,197'},0.2)`,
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
                <a href={p.link} target="_blank" rel="noreferrer" className="inner-link" style={{ color: p.color }}>
                  GitHub →
                </a>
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