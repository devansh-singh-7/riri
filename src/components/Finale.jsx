// src/components/Finale.jsx
// ─────────────────────────────────────────────────────────────
//  "Make a Wish" — Final Chapter.
//
//  • Kuromi-themed SVG birthday cake with 5 interactive candles.
//  • Tapping/clicking a candle blows out its flame with a puff
//    of smoke (≥ 44 px keyboard-accessible tap targets).
//  • When all candles are out:
//      1. Fires multi-burst fireworks via canvas-confetti.
//      2. Types out `content.finale` with a typewriter effect.
//      3. Reveals the Easter-egg sign-off ("P.S. happy birthday,
//         Randhawa.") plus "Make a wish" (stars & sparkles only)
//         and "Replay from the start" buttons.
// ─────────────────────────────────────────────────────────────

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "../context/LenisContext";
import content from "../data/content";

// Candle X positions inside the 320x260 cake SVG viewBox
const CANDLE_XS = [88, 124, 160, 196, 232];
const CANDLE_COLORS = ["#ff4fa3", "#c9a8e0", "#ff4fa3", "#c9a8e0", "#ff4fa3"];
const TOTAL_CANDLES = CANDLE_XS.length;

// ── Multi-burst fireworks helper ─────────────────────────────
function fireFireworks() {
  const palette = ["#ff4fa3", "#c9a8e0", "#5b2a86", "#ffffff", "#ffd166"];

  const bursts = [
    { delay: 0,   origin: { x: 0.5, y: 0.55 }, count: 90, spread: 95 },
    { delay: 220, origin: { x: 0.2, y: 0.50 }, count: 65, spread: 75 },
    { delay: 420, origin: { x: 0.8, y: 0.50 }, count: 65, spread: 75 },
    { delay: 680, origin: { x: 0.5, y: 0.42 }, count: 100, spread: 110 },
  ];

  bursts.forEach(({ delay, origin, count, spread }) => {
    setTimeout(() => {
      confetti({
        particleCount: count,
        spread,
        origin,
        colors: palette,
        startVelocity: 44,
        ticks: 210,
      });
    }, delay);
  });
}

// ── Stars & sparkles burst (no hearts) ───────────────────────
function fireWishStars() {
  confetti({
    particleCount: 75,
    spread: 100,
    origin: { y: 0.68 },
    shapes: ["star"],
    colors: ["#ff4fa3", "#c9a8e0", "#ffffff", "#ffd166"],
    scalar: 1.25,
    startVelocity: 38,
    ticks: 190,
  });
}

// ── Isolated Typewriter + Actions Card ──────────────────────
function FinaleMessage({ fullMessage, signoff, onReplay }) {
  const [typedCount, setTypedCount] = useState(0);
  const [wishSparkleKey, setWishSparkleKey] = useState(0);
  const typingDone = typedCount >= fullMessage.length;

  useEffect(() => {
    if (typedCount >= fullMessage.length) return;
    const timer = setTimeout(() => {
      setTypedCount((c) => c + 1);
    }, 26);
    return () => clearTimeout(timer);
  }, [typedCount, fullMessage.length]);

  const handleMakeWish = () => {
    fireWishStars();
    setWishSparkleKey((k) => k + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full rounded-3xl p-6
        bg-[#160f24]/90 border border-kuromi-purple/50
        shadow-[0_14px_40px_rgba(91,42,134,0.3)]"
    >
      {/* Typewriter message */}
      <p
        aria-live="polite"
        className="font-sans text-base sm:text-lg text-white/90
          leading-relaxed text-center min-h-[5.5rem]"
      >
        {fullMessage.slice(0, typedCount)}
        {!typingDone && (
          <span
            aria-hidden="true"
            className="inline-block w-0.5 h-5 bg-kuromi-pink ml-0.5 align-middle animate-pulse"
          />
        )}
      </p>

      {/* Easter-egg sign-off + action buttons */}
      <AnimatePresence>
        {typingDone && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-6 flex flex-col items-center gap-5"
          >
            <p className="font-display italic text-sm text-kuromi-lilac/85 text-center">
              {signoff}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
              {/* Make a wish button (stars & sparkles, no hearts) */}
              <div className="relative">
                <motion.button
                  type="button"
                  onClick={handleMakeWish}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="min-h-[44px] px-6 py-3 rounded-full
                    bg-gradient-to-r from-kuromi-pink to-[#d93e8a]
                    text-white font-sans font-bold text-sm tracking-wide
                    shadow-[0_0_24px_rgba(255,79,163,0.45)]
                    cursor-pointer select-none
                    focus-visible:outline-none focus-visible:ring-2
                    focus-visible:ring-white"
                >
                  Make a wish ✨
                </motion.button>

                {/* Local star & sparkle pop */}
                {wishSparkleKey > 0 && (
                  <div
                    key={wishSparkleKey}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
                      const rad = (deg * Math.PI) / 180;
                      return (
                        <motion.span
                          key={deg}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                          animate={{
                            x: Math.cos(rad) * 48,
                            y: Math.sin(rad) * 34,
                            opacity: 0,
                            scale: 1.2,
                          }}
                          transition={{ duration: 0.65, ease: "easeOut" }}
                          className="absolute text-sm"
                          style={{
                            color: idx % 2 === 0 ? "#ffd166" : "#c9a8e0",
                          }}
                        >
                          {idx % 2 === 0 ? "★" : "✦"}
                        </motion.span>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Replay from the start */}
              <motion.button
                type="button"
                onClick={onReplay}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="min-h-[44px] px-6 py-3 rounded-full
                  bg-kuromi-purple/30 hover:bg-kuromi-purple/45
                  border border-kuromi-lilac/40
                  text-kuromi-lilac font-sans font-semibold text-sm
                  cursor-pointer select-none
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-kuromi-pink"
              >
                Replay from the start ↺
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Finale() {
  const lenisRef = useLenis();
  const [blownOut, setBlownOut] = useState(() => new Set());
  const fireworksFiredRef = useRef(false);

  const fullMessage = content.finale ?? "";
  const signoff = content.easterEggs?.finaleSignoff ?? "";
  const blownCount = blownOut.size;
  const allOut = blownCount === TOTAL_CANDLES;

  // Blow out a single candle
  const handleBlowCandle = useCallback((idx) => {
    setBlownOut((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);

      if (next.size === TOTAL_CANDLES && !fireworksFiredRef.current) {
        fireworksFiredRef.current = true;
        fireFireworks();
      }
      return next;
    });
  }, []);

  const handleReplay = useCallback(() => {
    const lenis = lenisRef?.current;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.8 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [lenisRef]);

  return (
    <section
      id="finale"
      className="relative z-10 py-24 px-5 pb-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-md flex flex-col items-center">
        {/* ── Chapter badge ───────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-sans font-semibold tracking-[0.22em]
            uppercase text-kuromi-pink mb-3 text-center"
        >
          Final Chapter
        </motion.p>

        {/* ── Section title ────────────────────────────────── */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-display text-3xl sm:text-4xl text-center
            leading-snug text-white mb-3"
        >
          Make a Birthday Wish
        </motion.h2>

        {/* ── Candle status prompt ─────────────────────────── */}
        <p
          aria-live="polite"
          className="font-sans text-sm text-kuromi-lilac/80 text-center mb-8"
        >
          {allOut
            ? "All candles out! Happy Birthday, Riya ✨"
            : `Tap each candle to blow it out (${blownCount}/${TOTAL_CANDLES})`}
        </p>

        {/* ── Interactive SVG Cake ────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative w-full max-w-[320px] mb-10 select-none"
        >
          {/* Ambient glow behind cake */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-6 bottom-4
              rounded-full bg-kuromi-pink/15 blur-2xl"
          />

          <svg
            viewBox="0 0 320 260"
            className="relative w-full h-auto drop-shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Birthday cake with 5 candles"
          >
            {/* Cake plate */}
            <ellipse cx="160" cy="236" rx="134" ry="14" fill="#2a1b3d" stroke="#c9a8e0" strokeWidth="2" />

            {/* Bottom tier */}
            <rect x="48" y="164" width="224" height="68" rx="14" fill="#2d1646" stroke="#c9a8e0" strokeWidth="2" />
            {/* Bottom tier frosting drips */}
            <path
              d="M48 172 Q68 188 88 172 Q108 190 128 172 Q148 186 168 172 Q188 190 208 172 Q228 188 248 172 Q260 182 272 172 L272 164 Q272 158 260 158 L60 158 Q48 158 48 164 Z"
              fill="#ff4fa3"
            />

            {/* Top tier */}
            <rect x="74" y="102" width="172" height="60" rx="12" fill="#3c1e5c" stroke="#c9a8e0" strokeWidth="2" />
            {/* Top tier frosting drips */}
            <path
              d="M74 110 Q92 125 110 110 Q128 126 146 110 Q164 124 182 110 Q200 126 218 110 Q232 120 246 110 L246 102 Q246 96 234 96 L86 96 Q74 96 74 102 Z"
              fill="#c9a8e0"
            />

            {/* Cute Kuromi-style bow on bottom tier */}
            <g transform="translate(160, 202)" fill="#ff4fa3" stroke="#ffffff" strokeWidth="1.5">
              <ellipse cx="-12" cy="0" rx="11" ry="6.5" transform="rotate(-18 -12 0)" />
              <ellipse cx="12" cy="0" rx="11" ry="6.5" transform="rotate(18 12 0)" />
              <circle cx="0" cy="0" r="4.5" fill="#c9a8e0" />
            </g>

            {/* Decorative stars on cake */}
            <circle cx="92" cy="204" r="3" fill="#c9a8e0" />
            <circle cx="228" cy="204" r="3" fill="#c9a8e0" />
            <circle cx="114" cy="138" r="2.8" fill="#ff4fa3" />
            <circle cx="206" cy="138" r="2.8" fill="#ff4fa3" />
            <path
              d="M160 128 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5-2.4 -4.5 2.4 .9-5 -3.6-3.5 5-.7 Z"
              fill="#ffd166"
            />

            {/* 5 Candles */}
            {CANDLE_XS.map((cx, i) => {
              const isOut = blownOut.has(i);
              return (
                <g key={cx}>
                  {/* Candle body */}
                  <rect
                    x={cx - 5}
                    y="62"
                    width="10"
                    height="36"
                    rx="3"
                    fill={CANDLE_COLORS[i]}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  {/* Candle stripe */}
                  <line
                    x1={cx - 4}
                    y1="74"
                    x2={cx + 4}
                    y2="70"
                    stroke="#ffffff"
                    strokeWidth="2"
                    opacity="0.7"
                  />
                  <line
                    x1={cx - 4}
                    y1="86"
                    x2={cx + 4}
                    y2="82"
                    stroke="#ffffff"
                    strokeWidth="2"
                    opacity="0.7"
                  />
                  {/* Wick */}
                  <line
                    x1={cx}
                    y1="56"
                    x2={cx}
                    y2="62"
                    stroke="#e5e7eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Flame or puff of smoke */}
                  <AnimatePresence>
                    {!isOut ? (
                      <motion.g
                        key="flame"
                        style={{ originX: `${cx}px`, originY: "56px" }}
                        animate={{
                          scaleY: [1, 1.14, 0.94, 1.08, 1],
                          rotate: [-2, 3, -3, 2, -2],
                        }}
                        exit={{
                          scale: 0,
                          y: -14,
                          opacity: 0,
                          transition: { duration: 0.28, ease: "easeOut" },
                        }}
                        transition={{
                          duration: 1.1 + i * 0.15,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {/* Outer glow */}
                        <ellipse cx={cx} cy="45" rx="9" ry="13" fill="#ff4fa3" opacity="0.28" />
                        {/* Outer flame */}
                        <path
                          d={`M ${cx} 30 C ${cx + 7} 40, ${cx + 7} 52, ${cx} 55 C ${cx - 7} 52, ${cx - 7} 40, ${cx} 30 Z`}
                          fill="#ffd166"
                        />
                        {/* Inner flame */}
                        <path
                          d={`M ${cx} 38 C ${cx + 3.5} 44, ${cx + 3.5} 51, ${cx} 54 C ${cx - 3.5} 51, ${cx - 3.5} 44, ${cx} 38 Z`}
                          fill="#ffffff"
                        />
                      </motion.g>
                    ) : (
                      <motion.g
                        key="smoke"
                        initial={{ opacity: 0.85, y: 0, scale: 0.6 }}
                        animate={{ opacity: 0, y: -22, scale: 1.3 }}
                        transition={{ duration: 0.75, ease: "easeOut" }}
                      >
                        <circle cx={cx} cy="48" r="3.5" fill="#c9a8e0" opacity="0.6" />
                        <circle cx={cx + 3} cy="41" r="2.5" fill="#ffffff" opacity="0.45" />
                      </motion.g>
                    )}
                  </AnimatePresence>
                </g>
              );
            })}
          </svg>

          {/* Accessible ≥ 44px button overlays aligned to each candle */}
          {CANDLE_XS.map((cx, i) => {
            const isOut = blownOut.has(i);
            const leftPct = (cx / 320) * 100;
            return (
              <button
                key={`btn-${cx}`}
                type="button"
                onClick={() => handleBlowCandle(i)}
                disabled={isOut}
                aria-label={
                  isOut
                    ? `Candle ${i + 1} blown out`
                    : `Blow out candle ${i + 1}`
                }
                style={{ left: `${leftPct}%`, top: "6%" }}
                className="absolute -translate-x-1/2 min-w-[44px] min-h-[64px]
                  rounded-full bg-transparent cursor-pointer disabled:cursor-default
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-kuromi-pink"
              />
            );
          })}
        </motion.div>

        {/* ── Typewriter finale message & actions ─────────── */}
        <AnimatePresence>
          {allOut && (
            <FinaleMessage
              fullMessage={fullMessage}
              signoff={signoff}
              onReplay={handleReplay}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

