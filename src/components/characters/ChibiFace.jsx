// src/components/characters/ChibiFace.jsx
// ─────────────────────────────────────────────────────────────
//  Shared facial expression + wrapper primitives for all
//  original chibi mascots.
//
//  Moods: "happy" | "shocked" | "sleepy" | "cheer"
//  Includes periodic idle blinking, big sparkly eyes, and
//  tiny blush marks with thick rounded outlines.
// ─────────────────────────────────────────────────────────────

import { motion } from "framer-motion";

const OUTLINE = "#0d0b14";

/**
 * Renders big sparkly chibi eyes, mood eyebrows, blush marks, and mouth
 * centered around (cx, cy) inside a 140x140 SVG viewBox.
 */
export function ChibiFace({
  cx = 70,
  cy = 72,
  eyeSpread = 18,
  mood = "happy",
  blushColor = "#ff4fa3",
  mouthColor = OUTLINE,
  showFangs = false,
}) {
  const lx = cx - eyeSpread;
  const rx = cx + eyeSpread;

  return (
    <g>
      {/* ── Tiny blush marks ──────────────────────────────── */}
      <ellipse
        cx={lx - 7}
        cy={cy + 9}
        rx="6.5"
        ry="3.6"
        fill={blushColor}
        opacity="0.55"
      />
      <ellipse
        cx={rx + 7}
        cy={cy + 9}
        rx="6.5"
        ry="3.6"
        fill={blushColor}
        opacity="0.55"
      />

      {/* ── Eyes (mood-driven + periodic blink) ───────────── */}
      {mood === "sleepy" ? (
        <g stroke={OUTLINE} strokeWidth="3.8" strokeLinecap="round" fill="none">
          <path d={`M ${lx - 6} ${cy} Q ${lx} ${cy + 5} ${lx + 6} ${cy}`} />
          <path d={`M ${rx - 6} ${cy} Q ${rx} ${cy + 5} ${rx + 6} ${cy}`} />
        </g>
      ) : mood === "cheer" ? (
        <g stroke={OUTLINE} strokeWidth="3.8" strokeLinecap="round" fill="none">
          <path d={`M ${lx - 6} ${cy + 2} Q ${lx} ${cy - 6} ${lx + 6} ${cy + 2}`} />
          <path d={`M ${rx - 6} ${cy + 2} Q ${rx} ${cy - 6} ${rx + 6} ${cy + 2}`} />
        </g>
      ) : (
        <motion.g
          style={{ originX: `${cx}px`, originY: `${cy}px` }}
          animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            times: [0, 0.92, 0.95, 0.98, 1],
            ease: "easeInOut",
          }}
        >
          {[lx, rx].map((ex, i) => {
            const r = mood === "shocked" ? 8.5 : 7.5;
            return (
              <g key={i}>
                {/* Main iris */}
                <circle cx={ex} cy={cy} r={r} fill={OUTLINE} />
                {/* Big top-left sparkle */}
                <circle cx={ex - 2.4} cy={cy - 2.6} r={r * 0.36} fill="#ffffff" />
                {/* Tiny bottom-right sparkle */}
                <circle cx={ex + 2.4} cy={cy + 2.4} r={r * 0.17} fill="#ff4fa3" />
              </g>
            );
          })}
        </motion.g>
      )}

      {/* ── Shocked / Cheer extra sparkles ────────────────── */}
      {mood === "shocked" && (
        <g stroke="#ff4fa3" strokeWidth="2.4" strokeLinecap="round">
          <line x1={cx - 32} y1={cy - 18} x2={cx - 36} y2={cy - 26} />
          <line x1={cx + 32} y1={cy - 18} x2={cx + 36} y2={cy - 26} />
        </g>
      )}

      {/* ── Mouth ─────────────────────────────────────────── */}
      {mood === "shocked" ? (
        <ellipse
          cx={cx}
          cy={cy + 14}
          rx="4.8"
          ry="6"
          fill="#ff4fa3"
          stroke={mouthColor}
          strokeWidth="3"
        />
      ) : mood === "sleepy" ? (
        <circle
          cx={cx}
          cy={cy + 13}
          r="2.8"
          fill="none"
          stroke={mouthColor}
          strokeWidth="3"
        />
      ) : mood === "cheer" ? (
        <path
          d={`M ${cx - 7} ${cy + 10} Q ${cx} ${cy + 20} ${cx + 7} ${cy + 10} Z`}
          fill="#ff4fa3"
          stroke={mouthColor}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ) : (
        <g>
          {/* Cute w-shaped / cat-free chibi smile */}
          <path
            d={`M ${cx - 6} ${cy + 11} Q ${cx} ${cy + 17} ${cx + 6} ${cy + 11}`}
            fill="none"
            stroke={mouthColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {showFangs && (
            <>
              <polygon points={`${cx - 5},${cy + 12} ${cx - 3},${cy + 16} ${cx - 1},${cy + 12}`} fill="#ffffff" />
              <polygon points={`${cx + 1},${cy + 12} ${cx + 3},${cy + 16} ${cx + 5},${cy + 12}`} fill="#ffffff" />
            </>
          )}
        </g>
      )}
    </g>
  );
}

/**
 * Interactive / idle-bobbing wrapper for all character SVGs.
 * Uses a <button> when `onClick` is provided so it stays
 * keyboard-accessible and meets ≥ 44px tap targets.
 */
export function CharacterWrapper({
  size = 120,
  onClick,
  ariaLabel,
  className = "",
  bobDistance = 6,
  bobDuration = 3,
  children,
}) {
  const interactive = typeof onClick === "function";
  const Tag = interactive ? motion.button : motion.div;

  return (
    <Tag
      type={interactive ? "button" : undefined}
      onClick={onClick}
      aria-label={interactive ? ariaLabel : undefined}
      animate={{ y: [0, -bobDistance, 0] }}
      transition={{
        y: { duration: bobDuration, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={interactive ? { scale: 1.08 } : undefined}
      whileTap={interactive ? { scale: 0.92 } : undefined}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none
        ${
          interactive
            ? "min-w-[44px] min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kuromi-pink rounded-2xl"
            : ""
        } ${className}`}
    >
      {children}
    </Tag>
  );
}

