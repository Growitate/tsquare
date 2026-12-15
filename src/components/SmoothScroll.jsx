import React, { useEffect, createContext, useContext, useRef } from 'react';
import Lenis from 'lenis';

const LenisContext = createContext(null);

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    let lenis = null;
    let animId = null;
    let cancelled = false;

    const initLenis = () => {
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;

      function raf(time) {
        lenis.raf(time);
        animId = requestAnimationFrame(raf);
      }

      animId = requestAnimationFrame(raf);
      window.__lenis = lenis;
    };

    const timer = setTimeout(initLenis, 80);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (animId) cancelAnimationFrame(animId);
      if (lenis) lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return (
    <LenisContext.Provider value={lenisRef}>
      {children}
    </LenisContext.Provider>
  );
}

export function useLenis() {
  return useContext(LenisContext);
}
