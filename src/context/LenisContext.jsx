// src/context/LenisContext.jsx
// ─────────────────────────────────────────────────────────────
//  Initialises a single Lenis smooth-scroll instance and runs
//  its RAF loop for the entire app lifetime.
//  `locked` prop pauses / resumes the instance so it stays in
//  sync with useScrollLock without coupling them directly.
// ─────────────────────────────────────────────────────────────

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef } from "react";

const LenisCtx = createContext(null);

export function LenisProvider({ children, locked }) {
  const lenisRef = useRef(null);

  // ── Boot Lenis once ──────────────────────────────────────
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      // Classic ease-out expo
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // ── Mirror scroll-lock state into Lenis ─────────────────
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    locked ? lenis.stop() : lenis.start();
  }, [locked]);

  return <LenisCtx.Provider value={lenisRef}>{children}</LenisCtx.Provider>;
}

/** Returns the ref whose `.current` is the Lenis instance. */
export function useLenis() {
  return useContext(LenisCtx);
}

