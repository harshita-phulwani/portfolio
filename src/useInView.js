import { useEffect, useState } from 'react';

// True once the element has scrolled into view. It doesn't depend on the element's
// height, so long sections still appear on small screens.
export default function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      // Several updates can arrive together, so check them all.
      if (!entries.some((e) => e.isIntersecting)) return;
      setInView(true);
      obs.disconnect();
    }, { rootMargin: '0px 0px -12% 0px' });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}
