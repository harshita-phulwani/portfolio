import { useRef, useState } from 'react';
import { Reveal, SectionTitle } from './Reveal';
import Sigil from './Sigil';
import { useContent } from '../content';
import { CATEGORIES } from '../content/categories';

// The admin page saves one of two colours for every project.
const tint = (color) => ({ '--tint': color === '#2DD4BF' ? 'var(--hot-rgb)' : 'var(--text-rgb)' });

const Links = ({ project: p }) => (
  <div className="project-links">
    {p.link && <a className="button main" href={p.link} target="_blank" rel="noreferrer"><span>GitHub</span></a>}
    {p.paperLink && <a className="button" href={p.paperLink} target="_blank" rel="noreferrer"><span>Research paper</span></a>}
  </div>
);

const Details = ({ project: p, as: Title }) => (
  <>
    <p className="project-kind">{p.subtitle}</p>
    <Title>{p.title}</Title>
    <p className="project-text">{p.description}</p>
    <div className="tags">{(p.tags || []).map((t) => <span key={t}>{t}</span>)}</div>
    <Links project={p} />
  </>
);

// All other projects, chosen the way a player chooses a character.
function Roster({ projects }) {
  const [selected, setSelected] = useState([]); // empty = every category
  const [title, setTitle] = useState(projects[0].title);
  const tiles = useRef(null);

  const count = (category) => projects.filter((p) => p.categories?.includes(category)).length;
  const categories = CATEGORIES.filter(count);
  const matching = selected.length
    ? projects.filter((p) => p.categories?.some((c) => selected.includes(c)))
    : projects;
  const at = Math.max(0, matching.findIndex((p) => p.title === title));
  const current = matching[at];

  const toggle = (category) =>
    setSelected(selected.includes(category) ? selected.filter((c) => c !== category) : [...selected, category]);
  const step = (by) => {
    const next = (at + by + matching.length) % matching.length;
    setTitle(matching[next].title);
    // Keep the chosen tile visible in the sideways list on phones, without moving the page.
    const list = tiles.current; const tile = list.children[next];
    list.scrollTo({ left: tile.offsetLeft - list.clientWidth / 2, behavior: 'smooth' });
  };

  return (
    <>
      <h3 className="sub-title">Select a project</h3>
      {categories.length > 0 && (
        <div className="filters" role="group" aria-label="Filter projects by type">
          <button aria-pressed={!selected.length} onClick={() => setSelected([])}>All <span>{projects.length}</span></button>
          {categories.map((c) => (
            <button key={c} aria-pressed={selected.includes(c)} onClick={() => toggle(c)}>{c} <span>{count(c)}</span></button>
          ))}
        </div>
      )}

      <Reveal className="roster">
        <div className="chosen panel" style={tint(current.color)}>
          {/* A new key replays the entrance for every project. */}
          <div className="chosen-art" key={`art ${current.title}`}><Sigil name={current.title} /></div>
          <div className="chosen-info" aria-live="polite" key={current.title}><Details project={current} as="h4" /></div>
          <div className="chosen-steps">
            <button aria-label="Previous project" onClick={() => step(-1)}>◀</button>
            <span>{at + 1} / {matching.length}</span>
            <button aria-label="Next project" onClick={() => step(1)}>▶</button>
          </div>
        </div>
        <div className="tiles" ref={tiles} role="group" aria-label="Projects" key={selected.join()}>
          {matching.map((p, i) => (
            <button
              key={p.title}
              className="tile"
              aria-pressed={p === current}
              onClick={() => setTitle(p.title)}
              style={{ ...tint(p.color), '--d': `${Math.min(i, 24) * 0.022}s` }}
            >
              <Sigil name={p.title} />
              <span>{p.title}</span>
            </button>
          ))}
        </div>
      </Reveal>
    </>
  );
}

export default function Projects() {
  const { projects } = useContent();
  const featured = projects.filter((p) => p.highlight);
  const others = projects.filter((p) => !p.highlight);

  return (
    <section id="projects" className="section">
      <div className="wide">
        <SectionTitle tag="Agent select" ghost="Projects">Things I've shipped</SectionTitle>
        <p className="lead">
          A collection of projects across AI, computer vision, and tooling — from hackathon sprints to published research.
        </p>

        {featured.map((p) => (
          <Reveal key={p.title} as="article" className="headliner panel" style={tint(p.color)} data-scroll>
            <div className="headliner-art" aria-hidden="true"><Sigil name={p.title} /></div>
            <div className="headliner-info">
              {p.badge && <span className="badge">{p.badge}</span>}
              <Details project={p} as="h3" />
            </div>
          </Reveal>
        ))}

        {others.length > 0 && <Roster projects={others} />}
      </div>
    </section>
  );
}
