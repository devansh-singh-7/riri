// src/hooks/useScrollLock.js
// ─────────────────────────────────────────────────────────────
//  Locks / unlocks page scroll, handling iOS Safari's refusal
//  to respect overflow:hidden on body alone.
//
//  Strategy:
//   • position:fixed on body (saves & restores scrollY)
//   • overscroll-behavior:none on html & body
//   • touchmove preventDefault (passive:false) while locked so
//     iOS Safari cannot rubber-band scroll past the gate.
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";

const DATA_KEY = "data-scroll-lock-y";

function applyLock() {
  const scrollY = window.scrollY;
  document.body.setAttribute(DATA_KEY, String(scrollY));
  document.documentElement.style.overflow = "hidden";
  document.documentElement.style.overscrollBehavior = "none";
  document.body.style.overflow = "hidden";
  document.body.style.overscrollBehavior = "none";
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollY}px`;
  document.body.style.width = "100%";
  document.body.style.left = "0";
}

function removeLock() {
  const raw = document.body.getAttribute(DATA_KEY);
  const scrollY = raw ? parseInt(raw, 10) : 0;
  document.body.removeAttribute(DATA_KEY);
  document.documentElement.style.overflow = "";
  document.documentElement.style.overscrollBehavior = "";
  document.body.style.overflow = "";
  document.body.style.overscrollBehavior = "";
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  document.body.style.left = "";
  if (scrollY > 0) {
    window.scrollTo(0, scrollY);
  }
}

export function useScrollLock(initialLocked = true) {
  const [locked, setLocked] = useState(initialLocked);

  useEffect(() => {
    if (!locked) {
      removeLock();
      return undefined;
    }

    applyLock();

    const blockTouchMove = (e) => {
      e.preventDefault();
    };
    document.addEventListener("touchmove", blockTouchMove, { passive: false });

    return () => {
      document.removeEventListener("touchmove", blockTouchMove);
    };
  }, [locked]);

  // Always clean up on unmount
  useEffect(() => () => removeLock(), []);

  return [locked, setLocked];
}
