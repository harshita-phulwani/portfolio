import { useState, useEffect } from 'react';

const navItems = ['Why Me', 'Experience',  'Skills', 'Projects', 'Education', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Why Me');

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

  const scrollTo = (item) => {
    const sectionId = item.toLowerCase().replace(/\s+/g, '-');
    const element = document.getElementById(sectionId);
    
    if (element) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '0 48px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 64,
      background: scrolled ? 'rgba(11,18,32,0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(148,163,184,0.16)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: '-0.02em',
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          cursor: 'pointer',
        }}
        onClick={() => scrollTo('Why Me')}
      >HP</div>

      <div style={{ display: 'flex', gap: 8 }}>
        {navItems.map(item => (
          <button
            key={item}
            onClick={() => scrollTo(item)}
            style={{
              background: active === item ? 'rgba(45,212,191,0.14)' : 'transparent',
              border: 'none',
              color: active === item ? 'var(--accent)' : 'var(--text-dim)',
              fontFamily: 'var(--font-body)',
              fontSize: 12,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '6px 16px',
              borderRadius: 4,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}