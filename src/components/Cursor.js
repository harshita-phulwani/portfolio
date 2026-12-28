import { useEffect, useRef } from 'react';

const TARGETS = 'a, button, input';

// A crosshair. It opens up while the mouse moves, closes on anything that can be clicked,
// and shows a hit marker on a click.
export default function Cursor() {
  const ref = useRef(null);
  const tagRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let x = -1; let y = -1; let px = 0; let py = 0; let gap = 5; let frame = 0; let shot = 0;

    const update = () => {
      frame = 0;
      if (x < 0) return;
      const target = document.elementFromPoint(x, y)?.closest(TARGETS);
      const speed = Math.hypot(x - px, y - py);
      px = x; py = y;
      const goal = shot > 0 ? 15 : target ? 3 : Math.min(16, 5 + speed * 0.5);
      shot -= 1;
      gap += (goal - gap) * 0.3;
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.style.setProperty('--gap', `${gap.toFixed(1)}px`);
      el.classList.toggle('on-target', Boolean(target));
      tagRef.current.textContent = target?.dataset.see || '';
      el.style.opacity = 1;
      if (Math.abs(goal - gap) > 0.2 || shot > 0) queue();
    };
    function queue() { frame ||= requestAnimationFrame(update); }
    const move = (e) => { if (e.pointerType === 'mouse') { x = e.clientX; y = e.clientY; queue(); } };
    const click = () => {
      if (x < 0) return;
      shot = 5; queue();
      el.querySelector('.hit').animate([{ opacity: 1, transform: 'scale(0.6)' }, { opacity: 1, transform: 'scale(1)', offset: 0.4 }, { opacity: 0, transform: 'scale(1.25)' }], 280);
    };
    const leave = () => { el.style.opacity = 0; };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', click, { passive: true });
    window.addEventListener('scroll', queue, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', click);
      window.removeEventListener('scroll', queue);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <i /><i /><i /><i />
      <svg className="hit" width="34" height="34" viewBox="0 0 34 34"><path d="M4 4l8 8M30 4l-8 8M4 30l8-8M30 30l-8-8" stroke="currentColor" strokeWidth="2.5" /></svg>
      <span ref={tagRef} />
    </div>
  );
}
