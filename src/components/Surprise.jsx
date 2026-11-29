// src/components/Surprise.jsx
// ─────────────────────────────────────────────────────────────
//  Full-screen "Are u ready?" gate slide.
//
//  YESSS  → confetti burst, unlocks scroll, Lenis scrolls down.
//  no 😔  → dodges any pointer contact, caption cycles through
//           content.noCaptions each time it escapes.
// ─────────────────────────────────────────────────────────────

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import content from "../data/content";
import { useLenis } from "../context/LenisContext";

// ── Constants ───────────────────────────────────────────────
const CAPTIONS = content.noCaptions;
const PAD = 24; // viewport padding when clamping dodge position

function clamp(v, lo, hi) {
  return Math.min(Math.max(v, lo), hi);
}

function randomDodgePos(btnW, btnH) {
  const maxX = Math.max(PAD, window.innerWidth - btnW - PAD);
  const maxY = Math.max(PAD, window.innerHeight - btnH - PAD);
  return {
    x: clamp(PAD + Math.random() * (maxX - PAD), PAD, maxX),
    y: clamp(PAD + Math.random() * (maxY - PAD), PAD, maxY),
  };
}

// ── Component ───────────────────────────────────────────────
export default function Surprise({ onReady, nextSectionId = "main-content" }) {
  const lenisRef = useLenis();

  // ── dodge button state ─────────────────────────────────
  const placeholderRef = useRef(null); // invisible in-flow anchor
  const noBtnRef       = useRef(null); // the fixed button
  const [dodgePos,     setDodgePos]     = useState(null); // null until measured
  const [captionIdx,   setCaptionIdx]   = useState(-1);   // -1 = not yet dodged
  const [accepted,     setAccepted]     = useState(false);
  const dodgeCountRef  = useRef(0);

  // After mount, place the fixed button exactly over its placeholder
  useLayoutEffect(() => {
    if (placeholderRef.current) {
      const { left, top } = placeholderRef.current.getBoundingClientRect();
      setDodgePos({ x: left, y: top });
    }
  }, []);

  // ── dodge handler ──────────────────────────────────────
  const dodge = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();

    const btn = noBtnRef.current;
    const w   = btn ? btn.offsetWidth  : 90;
    const h   = btn ? btn.offsetHeight : 42;

    setDodgePos(randomDodgePos(w, h));
    dodgeCountRef.current += 1;
    setCaptionIdx(dodgeCountRef.current % CAPTIONS.length);
  }, []);

  // ── yes handler ────────────────────────────────────────
  const handleYes = useCallback(() => {
    // 1. Confetti — centre burst + side cannons 150ms later
    confetti({
      particleCount: 140,
      spread: 100,
      colors: ["#ff4fa3", "#5b2a86", "#c9a8e0", "#ffffff"],
      origin: { y: 0.55 },
      startVelocity: 48,
      gravity: 0.85,
      ticks: 220,
    });
    setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.65 },
        colors: ["#ff4fa3", "#c9a8e0", "#ffffff"],
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.65 },
        colors: ["#ff4fa3", "#c9a8e0", "#ffffff"],
      });
    }, 150);

    // 2. Hide dodge button & unlock scroll
    setAccepted(true);
    onReady();

    // 3. Smooth-scroll to next section via Lenis (after unlock settles)
    setTimeout(() => {
      const lenis = lenisRef?.current;
      if (lenis) {
        lenis.scrollTo(`#${nextSectionId}`, { duration: 1.6, offset: 0 });
      } else {
        document.getElementById(nextSectionId)?.scrollIntoView({ behavior: "smooth" });
      }
    }, 350);
  }, [onReady, nextSectionId, lenisRef]);

  // ─────────────────────────────────────────────────────────
  return (
    <section
      className="relative z-10 flex flex-col items-center justify-center
        min-h-dvh gap-6 px-6 text-center overflow-hidden"
    >
      {/* ── Heading ───────────────────────────────────────── */}
      <motion.h1
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.25, type: "spring", stiffness: 70, damping: 14 }}
        className="font-display text-3xl sm:text-5xl lg:text-7xl leading-tight
          bg-gradient-to-r from-kuromi-pink via-kuromi-lilac to-kuromi-purple
          bg-clip-text text-transparent max-w-2xl"
      >
        Are u ready for ur surprise??
      </motion.h1>

      {/* ── YESSS button ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.65, type: "spring", stiffness: 220, damping: 16 }}
      >
        <motion.button
          onClick={handleYes}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="relative px-12 py-5 rounded-2xl text-2xl font-bold font-sans
            text-white cursor-pointer select-none
            border border-kuromi-pink/40"
          style={{
            background: "linear-gradient(135deg, #ff4fa3 0%, #d93e8a 100%)",
            boxShadow:
              "0 0 28px #ff4fa388, 0 0 60px #5b2a8650, 0 4px 20px #0004",
          }}
        >
          {/* Animated inner glow on hover */}
          <motion.span
            className="absolute inset-0 rounded-2xl pointer-events-none"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            style={{
              background:
                "radial-gradient(circle at 50% 50%, #ff4fa340 0%, transparent 70%)",
            }}
          />
          YESSS ❤️
        </motion.button>
      </motion.div>

      {/* ── Caption above "no" (cycles on each dodge) ─────── */}
      <div className="h-6 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {captionIdx >= 0 && (
            <motion.p
              key={captionIdx}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
              className="text-sm text-kuromi-lilac/70 font-sans italic"
            >
              {CAPTIONS[captionIdx]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* ── Invisible in-flow anchor for initial "no" pos ─── */}
      <div
        ref={placeholderRef}
        aria-hidden="true"
        className="invisible font-sans text-sm px-5 py-2.5 min-w-[44px] min-h-[44px] rounded-xl"
      >
        no 😔
      </div>

      {/* ── Dodge "no" button — fixed, springs to new pos ─── */}
      <AnimatePresence>
        {dodgePos && !accepted && (
          <motion.button
            ref={noBtnRef}
            // Start at measured placeholder position, no initial anim
            initial={false}
            animate={{ x: dodgePos.x, y: dodgePos.y }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 520, damping: 28, mass: 0.7 }}
            onPointerEnter={dodge}
            onPointerDown={dodge}
            onTouchStart={dodge}
            onFocus={dodge}
            style={{ position: "fixed", left: 0, top: 0, touchAction: "none" }}
            className="z-50 font-sans text-sm px-5 py-2.5 min-w-[44px] min-h-[44px] rounded-xl
              text-gray-400 bg-gray-800/50 border border-gray-700/50
              cursor-pointer select-none"
            aria-label="no (you don't really want to click this)"
          >
            no 😔
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}

