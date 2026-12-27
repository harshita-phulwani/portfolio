import { useRef, useState } from 'react';
import useInView from '../useInView';
import { SectionLabel, sectionTitle } from './Experience';
import { useContent } from '../content';
import { CATEGORIES } from '../content/categories';

const FIRST_BATCH = 9; // cards shown before "Show all"

const rgb = (color) => (color === '#2DD4BF' ? '45,212,191' : '167,139,250');

function ProjectCard({ project: p, index, shown }) {
  return (
    <article
      className={`proj-card card${p.highlight ? ' featured' : ''}${shown ? ' shown' : ''}`}
      style={{ '--c': rgb(p.color), animationDelay: `${Math.min(index, FIRST_BATCH) * 0.06}s` }}
    >
      {p.badge && <span className="proj-badge">{p.badge}</span>}
      <div className="proj-bar" />
      <h3>{p.title}</h3>
      <div className="proj-subtitle">{p.subtitle}</div>
      <p className="body-text">{p.description}</p>
      <div className="proj-tags">
        {(p.tags || []).map((t) => <span key={t}>{t}</span>)}
      </div>
      {(p.link || p.paperLink) && (
        <div className="proj-links">
          {p.link && <a href={p.link} target="_blank" rel="noreferrer">GitHub →</a>}
          {p.paperLink && <a href={p.paperLink} target="_blank" rel="noreferrer">Research Paper →</a>}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const { projects } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref);
  const [selected, setSelected] = useState([]); // empty = every category
  const [showAll, setShowAll] = useState(false);

  const featured = projects.filter((p) => p.highlight);
  const others = projects.filter((p) => !p.highlight);
  const count = (category) => others.filter((p) => p.categories?.includes(category)).length;
  const categories = CATEGORIES.filter(count);

  const matching = selected.length
    ? others.filter((p) => p.categories?.some((c) => selected.includes(c)))
    : others;
  const visible = showAll ? matching : matching.slice(0, FIRST_BATCH);

  const choose = (next) => {
    setSelected(next);
    setShowAll(false);
  };
  const toggle = (category) =>
    choose(selected.includes(category) ? selected.filter((c) => c !== category) : [...selected, category]);

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg2)' }}>
      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionLabel label="Projects" inView={inView} />
        <h2 style={{ ...sectionTitle, marginBottom: 16 }}>Things I've shipped</h2>
        <p style={{ color: 'var(--text-dim)', fontSize: 14, marginBottom: 48, maxWidth: 480 }}>
          A collection of projects across AI, computer vision, and tooling — from hackathon sprints to published research.
        </p>

        {featured.length > 0 && (
          <>
            <h3 className="proj-heading">★ Highlights</h3>
            <div className="featured-grid">
              {featured.map((p, i) => <ProjectCard key={p.title} project={p} index={i} shown={inView} />)}
            </div>
          </>
        )}

        {others.length > 0 && (
          <>
            <div className="proj-toolbar">
              <h3 className="proj-heading">More projects</h3>
              <span role="status">Showing {visible.length} of {matching.length}</span>
            </div>

            {categories.length > 0 && (
              <div className="proj-filters" role="group" aria-label="Filter projects by type">
                <button aria-pressed={!selected.length} onClick={() => choose([])}>
                  All <span>{others.length}</span>
                </button>
                {categories.map((c) => (
                  <button key={c} aria-pressed={selected.includes(c)} onClick={() => toggle(c)}>
                    {c} <span>{count(c)}</span>
                  </button>
                ))}
              </div>
            )}

            {/* A new key per filter replays the entrance animation. */}
            <div className="proj-grid" key={selected.join()}>
              {visible.map((p, i) => (
                <ProjectCard key={p.title} project={p} index={i % FIRST_BATCH} shown={inView} />
              ))}
            </div>

            {matching.length > FIRST_BATCH && (
              <button className="proj-more" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
                {showAll ? 'Show fewer' : `Show all ${matching.length} projects`}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
