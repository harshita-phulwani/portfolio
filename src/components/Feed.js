import { useEffect, useState } from 'react';

const SECTIONS = ['experience', 'skills', 'projects', 'education', 'contact'];

// A game-style feed: one line in the corner the first time each section is reached.
export default function Feed() {
  const [lines, setLines] = useState([]);
  useEffect(() => {
    const timers = [];
    const obs = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target: { id } }) => {
        obs.unobserve(document.getElementById(id));
        setLines((all) => [...all, id]);
        timers.push(setTimeout(() => setLines((all) => all.filter((l) => l !== id)), 3200));
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => { obs.disconnect(); timers.forEach(clearTimeout); };
  }, []);
  return (
    <div className="feed" aria-hidden="true">
      {lines.map((id) => (
        <div key={id} className="feed-line">
          <span>You</span>
          <svg width="30" height="12" viewBox="0 0 30 12"><path d="M0 4h18V0l12 6-12 6V8H0z" fill="currentColor" /></svg>
          <span>{id === 'contact' ? 'Ace! All sections' : id}</span>
        </div>
      ))}
    </div>
  );
}
