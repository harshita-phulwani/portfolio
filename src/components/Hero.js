import { useEffect, useState } from 'react';
import { calm } from '../theme';

const roles = ['AI Engineer', 'Cloud Application Developer', 'Problem Solver', 'Tech Enthusiast'];
const NOISE = 'abcdefghijklmnopqrstuvwxyz0123456789/_+';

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

export default function Hero() {
  const role = useDecodedRole();
  return (
    <section id="why-me" className="hero">
      <div data-eye className="eye-spot" aria-hidden="true">
        <span className="eye-hint for-mouse">Move your mouse. It’s watching.</span>
        <span className="eye-hint for-touch">Tap the eye.</span>
      </div>

      <div className="hero-name framed in">
        <span className="frame-tag" aria-hidden="true">{role}</span>
        <h1 aria-label="Harshita Phulwani">
          <span className="rise"><span style={{ '--d': '0.25s' }}>Harshita</span></span>{' '}
          <span className="rise"><span className="surname" style={{ '--d': '0.4s' }}>Phulwani</span></span>
        </h1>
        <p className="sr-only">{roles.join(', ')}</p>
      </div>

      <div className="hero-foot">
        <p>
          Code meets intelligence. Ideas meet execution. I design AI that solves, scales, and stands out.
          Fast learner, faster builder, always experimenting. If you want innovation — you’re looking at it.
        </p>
        <div className="hero-actions">
          <a className="button-main" href="#contact" data-dilate data-see="good choice">Reach out</a>
          <a className="button-quiet" href="#projects">See the work</a>
          <span className="available">Available for opportunities</span>
        </div>
      </div>
    </section>
  );
}
