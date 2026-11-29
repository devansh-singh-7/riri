// src/components/FloatingDecor.jsx
// ─────────────────────────────────────────────────────────────
//  Renders a fixed, pointer-events-none layer of slowly drifting
//  kuromi-themed SVG shapes: skulls, stars, bows, sparkles,
//  cupcakes. Each piece has randomised size, position, speed,
//  and drift direction via framer-motion.
// ─────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { memo, useMemo } from "react";

// ── SVG shape catalogue ──────────────────────────────────────
const SHAPES = {
  skull: (
    <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 4C18.7 4 8 14.7 8 28c0 8.4 4.3 15.8 10.8 20.2V56a2 2 0 002 2h22.4a2 2 0 002-2v-7.8C51.7 43.8 56 36.4 56 28 56 14.7 45.3 4 32 4zm-8 36a4 4 0 110-8 4 4 0 010 8zm16 0a4 4 0 110-8 4 4 0 010 8zm-8 10h-4v-6h4v6zm4 0h-4v-6h4v6zm4 0h-4v-6h4v6z"/>
    </svg>
  ),

  star: (
    <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,4 39,24 60,24 43,38 50,58 32,46 14,58 21,38 4,24 25,24" />
    </svg>
  ),

  bow: (
    <svg viewBox="0 0 80 48" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* left wing */}
      <ellipse cx="20" cy="24" rx="20" ry="12" transform="rotate(-20 20 24)" />
      {/* right wing */}
      <ellipse cx="60" cy="24" rx="20" ry="12" transform="rotate(20 60 24)" />
      {/* centre knot */}
      <ellipse cx="40" cy="24" rx="7" ry="9" />
    </svg>
  ),

  sparkle: (
    <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 2 L35 29 L62 32 L35 35 L32 62 L29 35 L2 32 L29 29 Z" />
      <path d="M50 10 L51.5 20 L62 21.5 L51.5 23 L50 33 L48.5 23 L38 21.5 L48.5 20 Z" opacity=".6"/>
    </svg>
  ),

  cupcake: (
    <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* cherry */}
      <circle cx="32" cy="6" r="4" />
      <line x1="32" y1="10" x2="32" y2="18" stroke="currentColor" strokeWidth="2" fill="none"/>
      {/* frosting */}
      <path d="M14 24 Q18 14 32 14 Q46 14 50 24 Z" />
      {/* cup */}
      <path d="M12 26 L16 50 Q32 54 48 50 L52 26 Z" />
      {/* liner lines */}
      <line x1="22" y1="26" x2="20" y2="50" stroke="white" strokeWidth="1.5" opacity=".3" fill="none"/>
      <line x1="32" y1="26" x2="32" y2="52" stroke="white" strokeWidth="1.5" opacity=".3" fill="none"/>
      <line x1="42" y1="26" x2="44" y2="50" stroke="white" strokeWidth="1.5" opacity=".3" fill="none"/>
    </svg>
  ),
};

const SHAPE_KEYS = Object.keys(SHAPES);

// ── Colour palette for shapes ────────────────────────────────
const COLORS = [
  "#5b2a86", // kuromi-purple
  "#ff4fa3", // kuromi-pink
  "#c9a8e0", // kuromi-lilac
  "#ffffff",
];

// ── Deterministic seeded random (no dependency needed) ────────
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// ── Build a stable particle list ─────────────────────────────
function buildParticles(count = 28) {
  const rng = seededRandom(0xbeef1234);
  return Array.from({ length: count }, (_, i) => {
    const shapeKey = SHAPE_KEYS[Math.floor(rng() * SHAPE_KEYS.length)];
    const size = 18 + Math.floor(rng() * 34);           // 18 – 52 px
    const x = rng() * 100;                               // vw
    const y = rng() * 100;                               // vh
    const color = COLORS[Math.floor(rng() * COLORS.length)];
    const opacity = 0.08 + rng() * 0.14;                 // 0.08 – 0.22
    const duration = 18 + rng() * 24;                    // 18 – 42 s
    const driftX = (rng() - 0.5) * 60;                  // –30 → +30 px
    const driftY = (rng() - 0.5) * 60;
    const rotate = rng() * 360;
    const rotateDrift = (rng() - 0.5) * 40;             // ±20 deg
    const delay = -(rng() * duration);                   // start mid-cycle

    return { id: i, shapeKey, size, x, y, color, opacity, duration, driftX, driftY, rotate, rotateDrift, delay };
  });
}

// ── Component ────────────────────────────────────────────────
const FloatingDecor = memo(function FloatingDecor({ count = 20 }) {
  const particles = useMemo(() => buildParticles(count), [count]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            width: p.size,
            height: p.size,
            color: p.color,
            opacity: p.opacity,
            rotate: p.rotate,
            willChange: "transform, opacity",
          }}
          animate={{
            x: [0, p.driftX, 0],
            y: [0, p.driftY, 0],
            rotate: [p.rotate, p.rotate + p.rotateDrift, p.rotate],
            opacity: [p.opacity, p.opacity * 1.6, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.5, 1],
          }}
        >
          {SHAPES[p.shapeKey]}
        </motion.div>
      ))}
    </div>
  );
});

export default FloatingDecor;

