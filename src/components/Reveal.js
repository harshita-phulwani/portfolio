import { useRef } from 'react';
import useInView from '../useInView';

// Slams an element in as a solid block, then wipes the block away, the first time it is reached.
export function Reveal({ as: Tag = 'div', className = '', delay = 0, style, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in ' : ''}${className}`} style={{ '--d': `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

// A heading that is cut into place, over a giant word that slides past as the page scrolls.
export function SectionTitle({ tag, ghost, children }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={`title${inView ? ' in' : ''}`} data-scroll>
      {ghost && <span className="ghost" aria-hidden="true">{ghost}</span>}
      <span className="title-tag">{tag}</span>
      <h2>
        {children.split(' ').map((word, i) => (
          <span key={i}>{i > 0 && ' '}<span className="slam"><span style={{ '--d': `${0.1 + i * 0.08}s` }}>{word}</span></span></span>
        ))}
      </h2>
    </div>
  );
}
