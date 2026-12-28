import { useEffect, useRef } from 'react';

const TARGETS = 'a, button, input, .proj-card';

function describe(el) {
  if (!el) return '';
  if (el.dataset.see) return el.dataset.see;
  if (el.matches('.proj-card')) return 'project';
  if (el.matches('input')) return 'text';
  return el.matches('a') ? 'link' : 'button';
}

// A detection frame that locks on to whatever the mouse touches.
export default function Cursor() {
  const frameRef = useRef(null);
  const dotRef = useRef(null);
  const tagRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current; const dot = dotRef.current;
    let x = -1; let y = -1; let queued = 0;

    const update = () => {
      queued = 0;
      if (x < 0) return;
      const under = document.elementFromPoint(x, y);
      const target = under?.closest(TARGETS);
      const box = target?.getBoundingClientRect();
      const size = box ? [box.left - 6, box.top - 6, box.width + 12, box.height + 12] : [x - 18, y - 18, 36, 36];
      const label = describe(target) || (under?.closest('.hero') ? 'visitor' : '');
      dot.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
      frame.style.transform = `translate(${size[0]}px, ${size[1]}px)`;
      frame.style.width = `${size[2]}px`;
      frame.style.height = `${size[3]}px`;
      tagRef.current.textContent = label;
      frame.style.opacity = 1; dot.style.opacity = 1;
    };
    const queue = () => { queued ||= requestAnimationFrame(update); };
    const move = (e) => { if (e.pointerType === 'mouse') { x = e.clientX; y = e.clientY; queue(); } };
    const leave = () => { frame.style.opacity = 0; dot.style.opacity = 0; };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', queue, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', queue);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={frameRef} className="cursor cursor-frame corners"><span ref={tagRef} /></div>
      <div ref={dotRef} className="cursor cursor-dot" />
    </div>
  );
}
