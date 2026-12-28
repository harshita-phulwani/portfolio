import { useEffect, useState } from 'react';

const NOTES = [
  ['why-me', 'Here by accident?'], ['experience', 'Still reading.'], ['skills', 'Counting certificates.'],
  ['projects', 'Picking a favourite.'], ['education', 'Checking the fine print.'], ['contact', 'Called it.'],
];

// Just for fun: the further someone scrolls, the likelier they are to reach out.
// It only looks at the scroll position, and nothing is stored or sent.
export function useLikelihood() {
  const [state, setState] = useState({ percent: 3, note: NOTES[0][1] });
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const length = document.documentElement.scrollHeight - window.innerHeight;
      const percent = Math.round(3 + 94 * Math.min(1, window.scrollY / Math.max(1, length * 0.96)));
      const [, note] = NOTES.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * 0.5).pop() || NOTES[0];
      setState((s) => {
        const best = Math.max(s.percent, percent); // it never goes down
        return best === s.percent && note === s.note ? s : { percent: best, note };
      });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(measure); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return state;
}
