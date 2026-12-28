import { useEffect } from 'react';
import { calm } from './theme';

const clamp = (v) => Math.min(1, Math.max(0, v));

// Gives every element with data-scroll a CSS variable --p that runs from 0 to 1 while it
// crosses the screen. For data-scroll="pin" it runs while the first child stays pinned; if that
// child is taller than the screen, --over makes it scroll to its end before it is pinned. index.css turns --p
// into movement. Without it, or with reduced motion, everything rests in its final place.
export default function useScrollEffects() {
  useEffect(() => {
    if (calm()) return undefined;
    const elements = [...document.querySelectorAll('[data-scroll]')].map((el) => ({ el, p: null }));
    let frame = 0; let last = 0;

    const update = (now) => {
      const ease = 1 - Math.exp(-14 * Math.min((now - last) / 1000, 0.05));
      last = now;
      const H = window.innerHeight;
      let moving = false;
      elements.map((item) => [item, item.el.getBoundingClientRect()]).forEach(([item, box]) => {
        let goal = clamp((H - box.top) / (H + box.height));
        if (item.el.dataset.scroll === 'pin') {
          const stage = item.el.firstElementChild;
          const over = Math.max(0, stage.getBoundingClientRect().height - H);
          item.el.style.setProperty('--over', `${over * (stage.offsetHeight / stage.getBoundingClientRect().height)}px`);
          goal = clamp((-box.top - over) / Math.max(1, box.height - H - over));
        }
        if (item.p === goal) return;
        item.p = item.p === null || Math.abs(goal - item.p) < 0.0005 ? goal : item.p + (goal - item.p) * ease;
        item.el.style.setProperty('--p', item.p.toFixed(4));
        moving ||= item.p !== goal;
      });
      frame = moving ? requestAnimationFrame(update) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now() - 16;
      frame = requestAnimationFrame(update);
    };

    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, []);
}
