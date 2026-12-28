// Dark or light theme. public/index.html applies the saved choice before the page is drawn.
import { useState } from 'react';
import { flushSync } from 'react-dom';

const COLORS = { dark: '#0B1220', light: '#F2F3FA' };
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

  // The new theme opens like an iris from the button that was pressed.
  const toggle = (event) => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    const change = () => { flushSync(() => setTheme(next)); apply(next); };
    window.dispatchEvent(new Event('blink'));
    if (!document.startViewTransition || calm()) { change(); return; }

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(change);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.6, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {}); // skipped by the browser: the theme has still changed
  };

  return [theme, toggle];
}
