import { useEffect, useState } from 'react';
import { calm } from '../theme';

const LENGTH = 1900; // ms, matches the intro animations in index.css

// Once per visit, and never in the way of a link to a section or of reduced motion.
export function shouldPlayIntro() {
  if (calm() || window.location.hash) return false;
  try {
    if (sessionStorage.getItem('intro')) return false;
    sessionStorage.setItem('intro', 'seen');
  } catch { return false; }
  return true;
}

export default function Intro() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const finish = () => setDone(true);
    const timer = setTimeout(finish, LENGTH);
    const skip = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    skip.forEach((name) => window.addEventListener(name, finish, { passive: true }));
    return () => {
      clearTimeout(timer);
      skip.forEach((name) => window.removeEventListener(name, finish));
    };
  }, []);
  if (done) return null;
  return (
    <div className="intro" aria-hidden="true">
      <i /><i />
      <div className="intro-band"><b>Talent found</b></div>
    </div>
  );
}
