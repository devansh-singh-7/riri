// src/components/Background.jsx
// ─────────────────────────────────────────────────────────────
//  Fixed, GPU-friendly background behind all page content:
//   1. Section-reactive gradient sky (opacity-blended via
//      IntersectionObserver):
//        • default    → deep purple-black
//        • first-met  → midnight purple
//        • grateful   → pink sunset
//        • future     → aurora teal-purple
//        • finale     → fireworks night
//   2. Twinkling stars (22 on small screens, 44 on larger) +
//      occasional shooting stars (transform/opacity CSS only).
//   3. Crescent moon wearing a little jester hat silhouette.
//   4. 3 scroll-linked parallax layers (clouds, skulls, bows,
//      sparkles) using `useScroll` + `useTransform`.
//   5. Pauses animations when `document.hidden` is true.
// ─────────────────────────────────────────────────────────────

import { motion, useScroll, useTransform } from "framer-motion";
import { memo, useEffect, useMemo, useState } from "react";

// ── Section gradient layers (blended via opacity) ────────────
const SKY_MOODS = [
  {
    id: "default",
    gradient:
      "radial-gradient(ellipse at 50% 0%, #24123b 0%, #0d0b14 68%)",
  },
  {
    id: "first-met",
    gradient:
      "radial-gradient(ellipse at 30% 20%, #2e1554 0%, #160c2b 52%, #0d0b14 100%)",
  },
  {
    id: "grateful",
    gradient:
      "radial-gradient(ellipse at 70% 25%, #5c1949 0%, #2c1036 52%, #0d0b14 100%)",
  },
  {
    id: "future",
    gradient:
      "radial-gradient(ellipse at 40% 20%, #123b4a 0%, #24194a 52%, #0d0b14 100%)",
  },
  {
    id: "finale",
    gradient:
      "radial-gradient(ellipse at 50% 15%, #2b144d 0%, #150c2b 55%, #08060e 100%)",
  },
];

// ── Deterministic PRNG for stars & parallax items ────────────
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function buildStars(count) {
  const rng = seededRandom(0x57a21234);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: rng() * 100,
    y: rng() * 92,
    size: 1.5 + rng() * 2.2,
    dur: (2.6 + rng() * 3.2).toFixed(2),
    delay: (rng() * 4).toFixed(2),
    color: i % 5 === 0 ? "#ff4fa3" : i % 3 === 0 ? "#c9a8e0" : "#ffffff",
  }));
}

// ── Inline SVG decor shapes for the 3 parallax layers ────────
const DECOR_SVGS = {
  cloud: (
    <svg viewBox="0 0 120 56" fill="currentColor" aria-hidden="true">
      <path d="M24 46 H96 C108 46 116 38 116 28 C116 19 109 12 100 11 C97 4 89 0 80 0 C68 0 58 7 54 17 C50 14 45 12 39 12 C28 12 19 20 18 30 C10 31 4 37 4 44 C4 45 13 46 24 46 Z" />
    </svg>
  ),
  skull: (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M32 6C19.8 6 10 15.8 10 28c0 7.6 3.9 14.4 9.8 18.4V53a3 3 0 003 3h18.4a3 3 0 003-3v-6.6C50.1 42.4 54 35.6 54 28 54 15.8 44.2 6 32 6zm-8 31a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm16 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm-11 12v-5h6v5h-6z" />
    </svg>
  ),
  bow: (
    <svg viewBox="0 0 80 48" fill="currentColor" aria-hidden="true">
      <ellipse cx="20" cy="24" rx="19" ry="11" transform="rotate(-18 20 24)" />
      <ellipse cx="60" cy="24" rx="19" ry="11" transform="rotate(18 60 24)" />
      <circle cx="40" cy="24" r="7" />
    </svg>
  ),
  sparkle: (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M32 2 L36 28 L62 32 L36 36 L32 62 L28 36 L2 32 L28 28 Z" />
    </svg>
  ),
};

// Static item placements per parallax layer (percentages across viewport)
const LAYER_FAR = [
  { type: "cloud", x: 6,  y: 18, w: 120, color: "#5b2a86", op: 0.14, rot: 0 },
  { type: "cloud", x: 62, y: 42, w: 150, color: "#c9a8e0", op: 0.08, rot: 0 },
  { type: "cloud", x: 14, y: 78, w: 135, color: "#5b2a86", op: 0.12, rot: 0 },
];

const LAYER_MID = [
  { type: "skull", x: 10, y: 26, w: 28, color: "#c9a8e0", op: 0.12, rot: -12 },
  { type: "bow",   x: 78, y: 34, w: 32, color: "#ff4fa3", op: 0.14, rot: 14 },
  { type: "skull", x: 82, y: 72, w: 26, color: "#5b2a86", op: 0.18, rot: 10 },
  { type: "bow",   x: 16, y: 86, w: 30, color: "#c9a8e0", op: 0.12, rot: -8 },
];

const LAYER_NEAR = [
  { type: "sparkle", x: 22, y: 14, w: 18, color: "#ff4fa3", op: 0.22, rot: 0 },
  { type: "sparkle", x: 86, y: 54, w: 22, color: "#c9a8e0", op: 0.2,  rot: 15 },
  { type: "bow",     x: 8,  y: 62, w: 24, color: "#ff4fa3", op: 0.14, rot: -16 },
  { type: "sparkle", x: 68, y: 90, w: 20, color: "#ffffff", op: 0.16, rot: 8 },
];

function ParallaxLayer({ items, y }) {
  return (
    <motion.div
      style={{ y, willChange: "transform" }}
      className="pointer-events-none absolute inset-0"
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: `${item.x}%`,
            top: `${item.y}%`,
            width: item.w,
            color: item.color,
            opacity: item.op,
            transform: `rotate(${item.rot}deg)`,
          }}
        >
          {DECOR_SVGS[item.type]}
        </div>
      ))}
    </motion.div>
  );
}

// ── Crescent Moon with Little Jester Hat Silhouette ──────────
function JesterMoon() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="pointer-events-none absolute top-6 right-5 sm:top-10 sm:right-12
        w-20 h-20 sm:w-28 sm:h-28 opacity-40
        drop-shadow-[0_0_18px_rgba(201,168,224,0.35)]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Crescent moon */}
      <path
        d="M 68 26
           A 34 34 0 1 0 98 84
           A 27 27 0 1 1 68 26 Z"
        fill="#c9a8e0"
      />
      {/* Little jester hat perched on top of the crescent */}
      <g transform="translate(56, 20) rotate(-14)">
        {/* Left horn */}
        <path d="M 8 18 Q -6 4 -12 10 Q -4 14 2 20 Z" fill="#5b2a86" />
        {/* Right horn */}
        <path d="M 10 18 Q 22 0 30 8 Q 22 14 16 20 Z" fill="#ff4fa3" />
        {/* Hat rim */}
        <rect x="0" y="16" width="18" height="5" rx="2.5" fill="#c9a8e0" />
        {/* Tiny bells at tips */}
        <circle cx="-12" cy="10" r="2.6" fill="#ffd166" />
        <circle cx="30" cy="8" r="2.6" fill="#ffd166" />
      </g>
    </svg>
  );
}

// ── Main <Background /> ──────────────────────────────────────
const Background = memo(function Background() {
  const [activeMood, setActiveMood] = useState("default");
  const [paused, setPaused] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 639px)").matches
      : true
  );

  // Track screen size for star count limit
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const onChange = (e) => setIsSmallScreen(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause CSS animations when tab is hidden
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Observe sections to blend background mood smoothly
  useEffect(() => {
    const ids = ["first-met", "grateful", "future", "finale"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveMood(visible[0].target.id);
        } else if (window.scrollY < window.innerHeight * 0.45) {
          setActiveMood("default");
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // 3 scroll-linked parallax speeds (transform only)
  const { scrollYProgress } = useScroll();
  const yFar  = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yMid  = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yNear = useTransform(scrollYProgress, [0, 1], [0, -230]);

  const stars = useMemo(
    () => buildStars(isSmallScreen ? 22 : 44),
    [isSmallScreen]
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-kuromi-black ${
        paused ? "bg-paused" : ""
      }`}
    >
      {/* ── Section-reactive gradient layers ──────────────── */}
      {SKY_MOODS.map((mood) => (
        <div
          key={mood.id}
          style={{
            background: mood.gradient,
            opacity: activeMood === mood.id ? 1 : 0,
            willChange: "opacity",
          }}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        />
      ))}

      {/* ── Twinkling stars (CSS transform/opacity) ───────── */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="animate-sky-twinkle absolute rounded-full"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            "--twinkle-dur": `${s.dur}s`,
            "--twinkle-delay": `${s.delay}s`,
          }}
        />
      ))}

      {/* ── Occasional shooting stars ─────────────────────── */}
      <span
        className="animate-sky-shoot absolute top-[14%] left-[72%]
          w-20 h-[2px] rounded-full
          bg-gradient-to-r from-white via-kuromi-lilac to-transparent"
        style={{ "--shoot-dur": "11s", "--shoot-delay": "2s" }}
      />
      {!isSmallScreen && (
        <span
          className="animate-sky-shoot absolute top-[28%] left-[88%]
            w-16 h-[2px] rounded-full
            bg-gradient-to-r from-kuromi-pink via-white to-transparent"
          style={{ "--shoot-dur": "15s", "--shoot-delay": "7.5s" }}
        />
      )}

      {/* ── Crescent moon with jester hat ─────────────────── */}
      <JesterMoon />

      {/* ── 3 Parallax layers (clouds, skulls, bows, sparkles) */}
      <ParallaxLayer items={LAYER_FAR}  y={yFar}  />
      <ParallaxLayer items={LAYER_MID}  y={yMid}  />
      <ParallaxLayer items={LAYER_NEAR} y={yNear} />
    </div>
  );
});

export default Background;

