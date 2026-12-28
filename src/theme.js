// Dark or light theme. public/index.html applies the saved choice before the page is drawn.
import { useState } from 'react';
import { flushSync } from 'react-dom';

const COLORS = { dark: '#0F1923', light: '#ECE8E1' };
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const getTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme]);
  try { localStorage.setItem('theme', theme); } catch { /* private browsing: works until the page closes */ }
  window.dispatchEvent(new Event('themechange'));
}

export function useTheme() {
  const [theme, setTheme] = useState(getTheme);

  // The new theme cuts across the page in one diagonal slash.
  const toggle = () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    const change = () => { flushSync(() => setTheme(next)); apply(next); };
    if (!document.startViewTransition || calm()) { change(); return; }

    document.startViewTransition(change).ready.then(() => {
      document.documentElement.animate(
        { clipPath: ['polygon(0 0, 0 0, -60% 100%, -60% 100%)', 'polygon(0 0, 160% 0, 100% 100%, -60% 100%)'] },
        { duration: 600, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {}); // skipped by the browser: the theme has still changed
  };

  return [theme, toggle];
}
