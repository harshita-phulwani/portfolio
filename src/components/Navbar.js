import { useState, useEffect } from 'react';
import { useTheme } from '../theme';
import { useLikelihood } from './Likelihood';

const navItems = ['Why Me', 'Experience',  'Skills', 'Projects', 'Education', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Why Me');
  const [open, setOpen] = useState(false); // menu on small screens
  const [theme, toggleTheme] = useTheme();
  const { percent, note } = useLikelihood();
  const other = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    // 1. Handle Scroll logic (Background + Top-of-page forced active)
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      
      // FALLBACK: If at the very top, force "Why Me" to be active
      if (window.scrollY < 100) {
        setActive('Why Me');
      }
    };
    
    window.addEventListener('scroll', onScroll);

    // 2. Intersection Observer Logic
    const observerOptions = {
      root: null,
      // Margin adjustment: helps detect sections as they pass the middle of the viewport
      rootMargin: '-10% 0px -60% 0px', 
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        // Only update if the entry is intersecting AND we aren't at the very top
        // (to let the scroll listener handle the Hero/Why Me section)
        if (entry.isIntersecting && window.scrollY > 100) {
          const id = entry.target.id;
          const matchedItem = navItems.find(
            item => item.toLowerCase().replace(/\s+/g, '-') === id
          );
          if (matchedItem) setActive(matchedItem);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const sectionId = item.toLowerCase().replace(/\s+/g, '-');
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // Links such as #contact scroll to their section, then leave the address. Otherwise it would
  // still say #contact after the visitor has scrolled somewhere else.
  useEffect(() => {
    const { hash, pathname, search } = window.location;
    const clearHash = () => {
      if (window.location.hash) window.history.replaceState(null, '', pathname + search);
    };
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    clearHash();
    window.addEventListener('hashchange', clearHash);
    return () => window.removeEventListener('hashchange', clearHash);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const scrollTo = (item) => {
    setOpen(false);
    const sectionId = item.toLowerCase().replace(/\s+/g, '-');
    // The offset for this fixed bar is scroll-margin-top in index.css.
    document.getElementById(sectionId)?.scrollIntoView();
  };

  return (
    <nav className="navbar" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      display: 'flex', alignItems: 'center',
      height: 64,
      background: open ? 'var(--navy)' : scrolled ? 'rgba(var(--navy-rgb),0.86)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled || open ? '1px solid var(--border2)' : '1px solid transparent',
      transition: 'all 0.4s ease',
    }}>
      <button
        aria-label="Back to top"
        style={{
          border: 'none',
          padding: '8px 0',
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: '-0.02em',
          background: 'none',
          color: 'var(--accent)',
          cursor: 'pointer',
        }}
        onClick={() => scrollTo('Why Me')}
      >HP</button>

      <button className="likelihood" onClick={() => scrollTo('Contact')} title="Just for fun. It only looks at how far you’ve scrolled.">
        <span className="note">{note}</span> {percent}% likely to reach out
      </button>

      <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${other} theme`} title={`Switch to ${other} theme`} data-see={other}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <mask id="moon"><rect width="24" height="24" fill="#fff" /><circle className="bite" cx="17" cy="8" r="7" fill="#000" /></mask>
          <circle className="disc" cx="12" cy="12" r="8" fill="currentColor" mask="url(#moon)" />
          <path className="rays" d="M12 1v2.6M12 20.4V23M1 12h2.6M20.4 12H23M4.2 4.2 6 6M18 18l1.8 1.8M4.2 19.8 6 18M18 6l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <button className="nav-toggle" aria-label="Menu" aria-expanded={open} aria-controls="nav-items" onClick={() => setOpen(!open)}>
        {open ? '✕' : '☰'}
      </button>

      <div id="nav-items" className={`nav-items${open ? ' open' : ''}`}>
        {navItems.map(item => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            style={{
              background: active === item ? 'rgba(var(--teal-rgb),0.14)' : 'transparent',
              border: 'none',
              color: active === item ? 'var(--accent)' : 'var(--text-dim)',
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '6px 12px',
              borderRadius: 4,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <span className="nav-progress" style={{ transform: `scaleX(${percent / 100})` }} />
    </nav>
  );
}