import { useEffect, useState } from 'react';
import { calm } from '../theme';

const roles = ['AI Engineer', 'Cloud Application Developer', 'Problem Solver', 'Tech Enthusiast'];
const NOISE = 'ABCDEFGHJKLMNPQRSTUVXYZ0123456789/+';

// Decodes one role after another, letter by letter.
function useDecodedRole() {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (calm()) return undefined;
    let role = 0; let solved = roles[0].length; let wait = 0;
    const timer = setInterval(() => {
      const target = roles[role];
      if (solved < target.length) {
        solved = Math.min(target.length, solved + 1);
        setText([...target].map((c, i) => (i < solved || c === ' ' ? c : NOISE[Math.floor(Math.random() * NOISE.length)])).join(''));
      } else if ((wait += 1) > 55) {
        wait = 0; solved = 0; role = (role + 1) % roles.length;
      }
    }, 40);
    return () => clearInterval(timer);
  }, []);
  return text;
}

const Name = () => (
  <>
    <span className="name-word"><span>Harshita</span></span>{' '}
    <span className="name-word"><span>Phulwani</span></span>
  </>
);

// The section is taller than the screen. While it is pinned, scrolling cuts the name in half,
// shatters the initials behind it and fills the screen with red (see "Hero" in index.css).
export default function Hero() {
  const role = useDecodedRole();
  return (
    <section id="why-me" className="hero" data-scroll="pin">
      <div className="hero-stage">
        <span className="hero-slash" aria-hidden="true" />
        <div data-mark className="mark-spot" aria-hidden="true" />

        <div className="hero-side">
          <p className="hero-role" aria-hidden="true">{role}</p>
          <p className="sr-only">{roles.join(', ')}</p>
          <p className="hero-text">
            Code meets intelligence. Ideas meet execution. I design AI that solves, scales, and stands out.
            Fast learner, faster builder, always experimenting. If you want innovation — you’re looking at it.
          </p>
          <div className="hero-actions">
            <a className="button main" href="#contact" data-see="good choice"><span>Reach out</span></a>
            <a className="button" href="#projects"><span>See the work</span></a>
          </div>
        </div>

        <h1 aria-label="Harshita Phulwani">
          <span className="name-half top"><Name /></span>
          <span className="name-half bottom" aria-hidden="true"><Name /></span>
        </h1>

        <p className="available">Available for opportunities</p>

        <div className="hero-flood" aria-hidden="true"><b>Ideas meet</b><b>execution</b></div>
      </div>
    </section>
  );
}
