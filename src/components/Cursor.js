import { useEffect, useRef } from 'react';

const styles = {
  outer: {
    position: 'fixed',
    top: 0, left: 0,
    width: 32, height: 32,
    borderRadius: '50%',
    border: '1.5px solid rgba(45,212,191,0.8)',
    opacity: 0,
    pointerEvents: 'none',
    zIndex: 99999,
    transform: 'translate(-50%,-50%)',
    transition: 'transform 0.12s ease, opacity 0.2s',
    mixBlendMode: 'exclusion',
  },
  inner: {
    position: 'fixed',
    top: 0, left: 0,
    width: 6, height: 6,
    borderRadius: '50%',
    background: 'var(--accent)',
    opacity: 0,
    pointerEvents: 'none',
    zIndex: 99999,
    transform: 'translate(-50%,-50%)',
    transition: 'transform 0.04s ease',
  }
};

export default function Cursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      // Hidden until the mouse moves, so it doesn't sit in the corner.
      [outerRef, innerRef].forEach((r) => { if (r.current) r.current.style.opacity = 1; });
      if (outerRef.current) {
        outerRef.current.style.left = e.clientX + 'px';
        outerRef.current.style.top = e.clientY + 'px';
      }
      if (innerRef.current) {
        innerRef.current.style.left = e.clientX + 'px';
        innerRef.current.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <div ref={outerRef} className="cursor" style={styles.outer} />
      <div ref={innerRef} className="cursor" style={styles.inner} />
    </>
  );
}
