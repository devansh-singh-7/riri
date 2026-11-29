// src/components/characters/Chibi.jsx
// ─────────────────────────────────────────────────────────────
//  <Chibi name="riya" /> & <Chibi name="me" /> + <ChibiDuo />
//
//  Riya:
//   • Warm brown/copper-auburn chin-length bob, wispy bangs,
//     bouncy hair sway, small pink/purple bow clip
//   • Cheeky scrunched-up squinty grin (default), brown eyes,
//     tiny nose ring, faint blush
//   • Black cropped tee (checkered-flag + star), black cargo
//     pants w/ zipper, gold bracelets, black belt bag w/ pink
//     cross patch & jiggling white/pink plush
//   • Gola (shaved ice) cup + spoon; tap → brain-freeze shiver
//     + sparkle burst, then back to grin
//
//  Me:
//   • Voluminous messy black waves/curls w/ bouncy sway
//   • Relaxed half-lidded "chill" eyes (default), slow sleepy
//     blink, lazy head bob, thick brows, light mustache & stubble
//   • Black ear gauges/plugs, oversized black tee w/ purple star
//     & skull print, dark pants; optional `carryingGift` prop
//   • Tap → smug eyebrow raise + peace sign
//
//  <ChibiDuo />:
//   • Side-by-side duo; tapping either triggers a high-five
//     with a sparkle burst and Riya's cheeky grin.
// ─────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";

const OUTLINE = "#0d0b14";

// ── Reusable local sparkle burst ─────────────────────────────
const SPARKLE_ANGLES = [0, 50, 100, 150, 210, 260, 310];

function ChibiSparkleBurst({ burstKey, color = "#ff4fa3" }) {
  if (!burstKey) return null;
  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
    >
      {SPARKLE_ANGLES.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const dist = idx % 2 === 0 ? 44 : 32;
        return (
          <motion.span
            key={deg}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
            animate={{
              x: Math.cos(rad) * dist,
              y: Math.sin(rad) * dist - 10,
              scale: [0.5, 1.25, 0],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute text-sm select-none"
            style={{ color: idx % 2 === 0 ? color : "#c9a8e0" }}
          >
            ✦
          </motion.span>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  Riya SVG
// ─────────────────────────────────────────────────────────────
function RiyaSvg({ mood = "happy", brainFreeze = false, walking = false }) {
  const effectiveMood = brainFreeze ? "shocked" : mood;
  const isCheekyDefault = effectiveMood === "happy";

  return (
    <svg
      viewBox="0 0 150 165"
      className="w-full h-full overflow-visible drop-shadow-[0_6px_14px_rgba(91,42,134,0.4)]"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── Back hair (auburn-brown chin-length bob) ──────── */}
      <motion.g
        style={{ originX: "75px", originY: "42px" }}
        animate={{ rotate: [-2.2, 2.2, -2.2] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M 30 56
             C 24 78 29 98 42 102
             L 108 102
             C 121 98 126 78 120 56 Z"
          fill="#5c2c1d"
          stroke={OUTLINE}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Copper/auburn tips */}
        <path
          d="M 33 84 Q 42 98 52 96 M 117 84 Q 108 98 98 96"
          fill="none"
          stroke="#9b4827"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </motion.g>

      {/* ── Black cargo pants + zipper detail ─────────────── */}
      <g>
        {/* Left leg */}
        <motion.path
          animate={walking ? { rotate: [-8, 8, -8] } : { rotate: 0 }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "62px", originY: "118px" }}
          d="M 52 118 L 48 152 Q 56 156 66 152 L 69 118 Z"
          fill="#15121e"
          stroke={OUTLINE}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Right leg */}
        <motion.path
          animate={walking ? { rotate: [8, -8, 8] } : { rotate: 0 }}
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "88px", originY: "118px" }}
          d="M 81 118 L 84 152 Q 94 156 102 152 L 98 118 Z"
          fill="#15121e"
          stroke={OUTLINE}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Cargo pockets & silver zipper detail */}
        <rect x="47" y="131" width="11" height="10" rx="2" fill="#221d30" stroke={OUTLINE} strokeWidth="2.5" />
        <line x1="48" y1="133" x2="57" y2="133" stroke="#c9a8e0" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="92" y="131" width="11" height="10" rx="2" fill="#221d30" stroke={OUTLINE} strokeWidth="2.5" />
        <line x1="93" y1="133" x2="102" y2="133" stroke="#c9a8e0" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* ── Cropped black tee (checkered-flag + star) ─────── */}
      <path
        d="M 50 93 L 45 117 Q 75 121 105 117 L 100 93 Z"
        fill="#120f1a"
        stroke={OUTLINE}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      {/* Tiny checkered-flag print */}
      <g transform="translate(56, 100)">
        <rect x="0" y="0" width="4" height="4" fill="#ffffff" />
        <rect x="4" y="0" width="4" height="4" fill="#5b2a86" />
        <rect x="0" y="4" width="4" height="4" fill="#5b2a86" />
        <rect x="4" y="4" width="4" height="4" fill="#ffffff" />
      </g>
      {/* Tiny star graphic */}
      <path
        d="M 86 99 l 1.6 3.3 3.6 .5 -2.6 2.5 .6 3.6 -3.2-1.7 -3.2 1.7 .6-3.6 -2.6-2.5 3.6-.5 Z"
        fill="#ff4fa3"
      />

      {/* ── Black belt bag + pink cross patch + jiggling plush */}
      <g transform="translate(54, 113)">
        <rect
          x="0"
          y="0"
          width="42"
          height="13"
          rx="5"
          fill="#1f192b"
          stroke={OUTLINE}
          strokeWidth="3"
        />
        {/* Small pink cross patch */}
        <path
          d="M 10 3.5 h 3 v 2.2 h 2.2 v 3 h -2.2 v 2.2 h -3 v -2.2 h -2.2 v -3 h 2.2 Z"
          fill="#ff4fa3"
        />
        {/* Tiny white/pink plush clipped to bag that jiggles */}
        <motion.g
          style={{ originX: "38px", originY: "6px" }}
          animate={{ rotate: [-10, 12, -10], y: [0, 2, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="42" cy="11" r="6.5" fill="#fff5fb" stroke={OUTLINE} strokeWidth="2.6" />
          <circle cx="38.5" cy="5.5" r="2.6" fill="#ff4fa3" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="45.5" cy="5.5" r="2.6" fill="#ff4fa3" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="40.5" cy="11" r="1" fill={OUTLINE} />
          <circle cx="43.5" cy="11" r="1" fill={OUTLINE} />
        </motion.g>
      </g>

      {/* ── Arms + thin gold bracelets + Gola (shaved ice) ── */}
      {/* Left arm */}
      <path
        d="M 48 97 Q 36 105 42 114"
        fill="none"
        stroke="#f8d5c0"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 48 97 Q 36 105 42 114"
        fill="none"
        stroke={OUTLINE}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.25"
      />
      {/* Right arm holding gola cup */}
      <path
        d="M 102 97 Q 116 104 114 114"
        fill="none"
        stroke="#f8d5c0"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Thin gold bracelets */}
      <ellipse cx="113" cy="110" rx="5" ry="2.2" fill="none" stroke="#ffd166" strokeWidth="2" />
      <ellipse cx="114" cy="113" rx="5" ry="2.2" fill="none" stroke="#ffd166" strokeWidth="2" />

      {/* Cup of shaved ice (gola) + spoon */}
      <g transform="translate(106, 94)">
        {/* Shaved ice dome */}
        <path
          d="M 2 14 Q 11 1 20 14 Z"
          fill="#e0f7ff"
          stroke={OUTLINE}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Pink & purple syrup drizzle */}
        <path d="M 5 11 Q 11 5 17 11" fill="none" stroke="#ff4fa3" strokeWidth="2.8" strokeLinecap="round" />
        {/* Spoon */}
        <line x1="14" y1="9" x2="21" y2="1" stroke="#ffd166" strokeWidth="2.4" strokeLinecap="round" />
        {/* Glass cup */}
        <path
          d="M 3 14 L 6 26 L 16 26 L 19 14 Z"
          fill="#c9a8e0"
          stroke={OUTLINE}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </g>

      {/* ── Big round chibi head ──────────────────────────── */}
      <motion.g
        animate={brainFreeze ? { x: [-3, 3, -3, 3, 0] } : { x: 0 }}
        transition={{ duration: 0.35, repeat: brainFreeze ? 2 : 0 }}
      >
        <ellipse
          cx="75"
          cy="61"
          rx="36"
          ry="33"
          fill="#f8d5c0"
          stroke={OUTLINE}
          strokeWidth="4.5"
        />

        {/* Faint blush */}
        <ellipse cx="52" cy="70" rx="6.5" ry="3.5" fill="#ff4fa3" opacity="0.45" />
        <ellipse cx="98" cy="70" rx="6.5" ry="3.5" fill="#ff4fa3" opacity="0.45" />

        {/* ── Facial expression ───────────────────────────── */}
        {brainFreeze || effectiveMood === "shocked" ? (
          <g>
            {/* Brain freeze wide sparkly brown eyes */}
            {[58, 92].map((ex, i) => (
              <g key={i}>
                <circle cx={ex} cy="60" r="8" fill="#3b1f14" stroke={OUTLINE} strokeWidth="2" />
                <circle cx={ex - 2.4} cy="57.5" r="3" fill="#ffffff" />
                <circle cx={ex + 2.2} cy="62.5" r="1.4" fill="#ff4fa3" />
              </g>
            ))}
            <ellipse cx="75" cy="76" rx="4.5" ry="6" fill="#ff4fa3" stroke={OUTLINE} strokeWidth="2.8" />
          </g>
        ) : effectiveMood === "sleepy" ? (
          <g stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M 52 61 Q 58 65 64 61" />
            <path d="M 86 61 Q 92 65 98 61" />
            <circle cx="75" cy="74" r="2.6" />
          </g>
        ) : isCheekyDefault ? (
          <g>
            {/* Cheeky scrunched-up squinty grin (^  ^) */}
            <path
              d="M 51 62 Q 58 54 65 62"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path
              d="M 85 62 Q 92 54 99 62"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            {/* Big cheeky grin */}
            <path
              d="M 65 72 Q 75 82 85 72 Z"
              fill="#ff4fa3"
              stroke={OUTLINE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
        ) : (
          <g>
            {/* Cheer / open sparkly brown eyes */}
            {[58, 92].map((ex, i) => (
              <g key={i}>
                <circle cx={ex} cy="60" r="7.5" fill="#3b1f14" stroke={OUTLINE} strokeWidth="1.8" />
                <circle cx={ex - 2.3} cy="57.5" r="2.8" fill="#ffffff" />
                <circle cx={ex + 2.2} cy="62.2" r="1.3" fill="#ff4fa3" />
              </g>
            ))}
            <path
              d="M 67 73 Q 75 82 83 73 Z"
              fill="#ff4fa3"
              stroke={OUTLINE}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Tiny nose ring */}
        <circle
          cx="77.5"
          cy="68.5"
          r="2.1"
          fill="none"
          stroke="#ffd166"
          strokeWidth="1.8"
        />

        {/* ── Wispy side-swept bangs & tousled crown ──────── */}
        <motion.g
          style={{ originX: "75px", originY: "35px" }}
          animate={{ rotate: [-1.8, 1.8, -1.8] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M 36 56
               C 36 28 54 18 75 18
               C 96 18 114 28 114 56
               Q 102 42 90 48
               Q 76 34 62 49
               Q 49 42 36 56 Z"
            fill="#6b3220"
            stroke={OUTLINE}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
          {/* Copper/auburn highlight streaks */}
          <path
            d="M 52 28 Q 62 34 65 44 M 84 26 Q 94 34 98 44"
            fill="none"
            stroke="#a84e2a"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.8"
          />

          {/* Small pink/purple bow clip (Kuromi nod) */}
          <g transform="translate(97, 34) rotate(18)">
            <ellipse cx="-6" cy="0" rx="6" ry="4" fill="#ff4fa3" stroke={OUTLINE} strokeWidth="2.6" />
            <ellipse cx="6" cy="0" rx="6" ry="4" fill="#ff4fa3" stroke={OUTLINE} strokeWidth="2.6" />
            <circle cx="0" cy="0" r="3" fill="#5b2a86" stroke={OUTLINE} strokeWidth="2.2" />
          </g>
        </motion.g>
      </motion.g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
//  Me SVG
// ─────────────────────────────────────────────────────────────
function MeSvg({
  mood = "happy",
  smugPeace = false,
  carryingGift = false,
  walking = false,
}) {
  return (
    <svg
      viewBox="0 0 150 165"
      className="w-full h-full overflow-visible drop-shadow-[0_6px_14px_rgba(91,42,134,0.4)]"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── Dark pants ────────────────────────────────────── */}
      <g>
        <motion.path
          animate={walking ? { rotate: [-8, 8, -8] } : { rotate: 0 }}
          transition={{ duration: 0.72, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "62px", originY: "118px" }}
          d="M 52 118 L 49 152 Q 58 156 67 152 L 69 118 Z"
          fill="#181424"
          stroke={OUTLINE}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <motion.path
          animate={walking ? { rotate: [8, -8, 8] } : { rotate: 0 }}
          transition={{ duration: 0.72, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "88px", originY: "118px" }}
          d="M 81 118 L 83 152 Q 92 156 101 152 L 98 118 Z"
          fill="#181424"
          stroke={OUTLINE}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>

      {/* ── Oversized black tee (purple star & skull print) ─ */}
      <path
        d="M 44 92 L 38 122 Q 75 128 112 122 L 106 92 Z"
        fill="#110e18"
        stroke={OUTLINE}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Tiny purple star + skull print */}
      <circle cx="75" cy="107" r="6" fill="#5b2a86" />
      <circle cx="73" cy="106" r="1.3" fill="#ffffff" />
      <circle cx="77" cy="106" r="1.3" fill="#ffffff" />
      <path
        d="M 92 100 l 1.4 3 3.2 .5 -2.3 2.2 .5 3.2 -2.8-1.5 -2.8 1.5 .5-3.2 -2.3-2.2 3.2-.5 Z"
        fill="#c9a8e0"
      />

      {/* ── Left arm (or carrying gift box in Future) ─────── */}
      {carryingGift ? (
        <g transform="translate(26, 98)">
          {/* Arm */}
          <path d="M 18 2 Q 10 10 14 16" fill="none" stroke="#c68b67" strokeWidth="7.5" strokeLinecap="round" />
          {/* Tiny gift box */}
          <rect x="0" y="6" width="22" height="18" rx="3" fill="#ff4fa3" stroke={OUTLINE} strokeWidth="3" />
          <rect x="9" y="6" width="4" height="18" fill="#ffffff" />
          <rect x="0" y="13" width="22" height="4" fill="#ffffff" />
          <circle cx="11" cy="5" r="3" fill="#c9a8e0" stroke={OUTLINE} strokeWidth="2" />
        </g>
      ) : (
        <path
          d="M 42 98 Q 32 107 37 115"
          fill="none"
          stroke="#c68b67"
          strokeWidth="8"
          strokeLinecap="round"
        />
      )}

      {/* ── Right arm (raises for peace sign ✌️ on tap) ──── */}
      <motion.g
        animate={smugPeace ? { y: -16, rotate: -14 } : { y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
        style={{ originX: "108px", originY: "102px" }}
      >
        <path
          d="M 108 98 Q 119 106 116 115"
          fill="none"
          stroke="#c68b67"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {smugPeace && (
          <g stroke="#c68b67" strokeWidth="3.5" strokeLinecap="round">
            <line x1="114" y1="112" x2="110" y2="101" />
            <line x1="118" y1="112" x2="122" y2="101" />
          </g>
        )}
      </motion.g>

      {/* ── Lazy head bob wrapper ─────────────────────────── */}
      <motion.g
        animate={{ y: [0, 2.5, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Black ear gauges / plugs on both ears */}
        <circle cx="38" cy="66" r="6" fill="#c68b67" stroke={OUTLINE} strokeWidth="3.2" />
        <circle cx="38" cy="67" r="3" fill={OUTLINE} stroke="#5b2a86" strokeWidth="1.2" />
        <circle cx="112" cy="66" r="6" fill="#c68b67" stroke={OUTLINE} strokeWidth="3.2" />
        <circle cx="112" cy="67" r="3" fill={OUTLINE} stroke="#5b2a86" strokeWidth="1.2" />

        {/* Warm brown round chibi head */}
        <ellipse
          cx="75"
          cy="62"
          rx="36"
          ry="33"
          fill="#c68b67"
          stroke={OUTLINE}
          strokeWidth="4.5"
        />

        {/* Faint blush */}
        <ellipse cx="52" cy="70" rx="6" ry="3.2" fill="#ff4fa3" opacity="0.38" />
        <ellipse cx="98" cy="70" rx="6" ry="3.2" fill="#ff4fa3" opacity="0.38" />

        {/* Thick dark eyebrows (smug raise on tap!) */}
        <motion.line
          x1="51"
          y1="50"
          x2="65"
          y2="49"
          stroke={OUTLINE}
          strokeWidth="4.2"
          strokeLinecap="round"
          animate={smugPeace ? { y: -4, rotate: -8 } : { y: 0, rotate: 0 }}
        />
        <line
          x1="85"
          y1="49"
          x2="99"
          y2="50"
          stroke={OUTLINE}
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* ── Relaxed half-lidded "chill" eyes + slow blink ─ */}
        {mood === "shocked" ? (
          <g>
            {[58, 92].map((ex, i) => (
              <g key={i}>
                <circle cx={ex} cy="60" r="8" fill={OUTLINE} />
                <circle cx={ex - 2.3} cy="57.5" r="2.8" fill="#ffffff" />
              </g>
            ))}
          </g>
        ) : (
          <motion.g
            style={{ originX: "75px", originY: "60px" }}
            animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              times: [0, 0.93, 0.96, 0.99, 1],
              ease: "easeInOut",
            }}
          >
            {[58, 92].map((ex, i) => (
              <g key={i}>
                <circle cx={ex} cy="60" r="7" fill={OUTLINE} />
                <circle cx={ex - 2} cy="59" r="2.3" fill="#ffffff" />
                {/* Half-lidded chill upper eyelid */}
                <path
                  d={`M ${ex - 8} ${58} L ${ex + 8} ${58} L ${ex + 8} ${52} L ${ex - 8} ${52} Z`}
                  fill="#c68b67"
                />
                <line
                  x1={ex - 7.5}
                  y1="58"
                  x2={ex + 7.5}
                  y2="58"
                  stroke={OUTLINE}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </motion.g>
        )}

        {/* Light mustache + hint of stubble */}
        <path
          d="M 66 73 Q 75 69 84 73"
          fill="none"
          stroke="#261918"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 68 78 Q 75 82 82 78"
          fill="none"
          stroke={OUTLINE}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Tiny stubble dots */}
        <g fill="#261918" opacity="0.45">
          <circle cx="67" cy="84" r="1" />
          <circle cx="72" cy="86" r="1" />
          <circle cx="78" cy="86" r="1" />
          <circle cx="83" cy="84" r="1" />
        </g>

        {/* ── Voluminous messy black waves/curls + bouncy sway */}
        <motion.g
          style={{ originX: "75px", originY: "36px" }}
          animate={{ rotate: [-2.4, 2.4, -2.4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M 32 58
               C 22 42 30 24 46 24
               C 50 12 68 10 78 16
               C 90 10 108 18 108 30
               C 122 32 124 50 114 58
               Q 104 42 94 48
               Q 82 34 70 46
               Q 56 36 46 48
               Q 38 44 32 58 Z"
            fill="#161220"
            stroke={OUTLINE}
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Fluffy curl highlights */}
          <path
            d="M 48 26 Q 58 20 66 26 M 84 22 Q 96 20 102 30"
            fill="none"
            stroke="#5b2a86"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.55"
          />
        </motion.g>
      </motion.g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
//  Main <Chibi /> Component
// ─────────────────────────────────────────────────────────────
export default function Chibi({
  name = "riya",
  size = 120,
  mood = "happy",
  onClick,
  carryingGift = false,
  walking = false,
  className = "",
}) {
  const [burstKey, setBurstKey] = useState(0);
  const [riyaFreeze, setRiyaFreeze] = useState(false);
  const [meSmug, setMeSmug] = useState(false);
  const timerRef = useRef(null);

  const handleTap = useCallback(
    (e) => {
      if (timerRef.current) clearTimeout(timerRef.current);

      setBurstKey((k) => k + 1);
      if (name === "riya") {
        setRiyaFreeze(true);
        timerRef.current = setTimeout(() => setRiyaFreeze(false), 1100);
      } else {
        setMeSmug(true);
        timerRef.current = setTimeout(() => setMeSmug(false), 1200);
      }

      if (typeof onClick === "function") {
        onClick(e);
      }
    },
    [name, onClick]
  );

  return (
    <motion.button
      type="button"
      onClick={handleTap}
      aria-label={name === "riya" ? "Chibi Riya" : "Chibi Me"}
      animate={{ y: [0, -5, 0] }}
      transition={{
        y: {
          duration: name === "riya" ? 3 : 3.6,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none
        min-w-[44px] min-h-[44px] cursor-pointer rounded-2xl
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kuromi-pink
        ${className}`}
    >
      {name === "riya" ? (
        <RiyaSvg mood={mood} brainFreeze={riyaFreeze} walking={walking} />
      ) : (
        <MeSvg
          mood={mood}
          smugPeace={meSmug}
          carryingGift={carryingGift}
          walking={walking}
        />
      )}

      <ChibiSparkleBurst
        burstKey={burstKey}
        color={name === "riya" ? "#7dd3fc" : "#ff4fa3"}
      />
    </motion.button>
  );
}

// ─────────────────────────────────────────────────────────────
//  <ChibiDuo /> — Side-by-side high-five interaction
// ─────────────────────────────────────────────────────────────
export function ChibiDuo({
  size = 104,
  carryingGift = false,
  walking = false,
  className = "",
}) {
  const [highFive, setHighFive] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const timerRef = useRef(null);

  const triggerHighFive = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setHighFive(true);
    setBurstKey((k) => k + 1);
    timerRef.current = setTimeout(() => setHighFive(false), 900);
  }, []);

  return (
    <div
      className={`relative inline-flex items-end justify-center gap-1 select-none ${className}`}
    >
      <motion.div
        animate={highFive ? { x: 8, rotate: 6 } : { x: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
      >
        <Chibi
          name="riya"
          size={size}
          mood={highFive ? "happy" : "happy"}
          walking={walking}
          onClick={triggerHighFive}
        />
      </motion.div>

      <motion.div
        animate={highFive ? { x: -8, rotate: -6 } : { x: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
      >
        <Chibi
          name="me"
          size={size}
          carryingGift={carryingGift}
          walking={walking}
          onClick={triggerHighFive}
        />
      </motion.div>

      <ChibiSparkleBurst burstKey={burstKey} color="#ff4fa3" />
    </div>
  );
}
