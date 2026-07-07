import { useState, useEffect } from 'react';

export function useIsMobile(breakpoint = 768) {
  // Starts false on both server and client so the first client render matches
  // the prerendered/SSR markup exactly; the real width is applied post-mount.
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const fn = () => setMobile(window.innerWidth < breakpoint);
    fn();
    window.addEventListener('resize', fn, { passive: true });
    return () => window.removeEventListener('resize', fn);
  }, [breakpoint]);
  return mobile;
}
