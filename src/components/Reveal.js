import { useRef } from 'react';
import useInView from '../useInView';

// Scans an element into view the first time it is reached.
export function Reveal({ as: Tag = 'div', className = '', delay = 0, style, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in ' : ''}${className}`} style={{ '--d': `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

// A heading inside a detection frame, the way computer vision marks what it has found.
export function SectionTitle({ tag, children }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={`framed${inView ? ' in' : ''}`}>
      <span className="frame-tag">{tag}</span>
      <h2>
        {children.split(' ').map((word, i) => (
          <span key={i}>{i > 0 && ' '}<span className="rise"><span style={{ '--d': `${0.15 + i * 0.07}s` }}>{word}</span></span></span>
        ))}
      </h2>
    </div>
  );
}
