// src/components/characters/Skully.jsx
// ─────────────────────────────────────────────────────────────
//  <Skully /> — Original ghost-skull mascot with a small bow.
//  Props: size, mood ("happy"|"shocked"|"sleepy"|"cheer"),
//         onClick, className
// ─────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { CharacterWrapper, ChibiFace } from "./ChibiFace";

export default function Skully({
  size = 120,
  mood = "happy",
  onClick,
  className = "",
}) {
  return (
    <CharacterWrapper
      size={size}
      onClick={onClick}
      ariaLabel="Skully the ghost mascot"
      bobDistance={7}
      bobDuration={3.2}
      className={className}
    >
      <svg
        viewBox="0 0 140 140"
        className="w-full h-full overflow-visible drop-shadow-[0_6px_14px_rgba(91,42,134,0.4)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Tiny stubby ghost arms ──────────────────────── */}
        <path
          d="M 28 78 Q 16 74 20 86 Q 24 94 34 90"
          fill="#f7efff"
          stroke="#0d0b14"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 112 78 Q 124 74 120 86 Q 116 94 106 90"
          fill="#f7efff"
          stroke="#0d0b14"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* ── Ghost-skull body (round cranium + wavy hem) ─── */}
        <path
          d="M 70 22
             C 40 22 28 42 28 68
             L 28 108
             Q 37 118 46 108
             Q 56 118 70 108
             Q 84 118 94 108
             Q 103 118 112 108
             L 112 68
             C 112 42 100 22 70 22 Z"
          fill="#f7efff"
          stroke="#0d0b14"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Soft lilac inner shading */}
        <path
          d="M 34 96 Q 70 106 106 96 L 106 106 Q 94 114 82 105 Q 70 114 58 105 Q 46 114 34 106 Z"
          fill="#c9a8e0"
          opacity="0.35"
        />

        {/* ── Small hot-pink bow on top-left ──────────────── */}
        <motion.g
          style={{ originX: "46px", originY: "30px" }}
          animate={{ rotate: [-4, 5, -4] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ellipse
            cx="37"
            cy="27"
            rx="9"
            ry="6"
            transform="rotate(-22 37 27)"
            fill="#ff4fa3"
            stroke="#0d0b14"
            strokeWidth="3.8"
          />
          <ellipse
            cx="54"
            cy="32"
            rx="9"
            ry="6"
            transform="rotate(14 54 32)"
            fill="#ff4fa3"
            stroke="#0d0b14"
            strokeWidth="3.8"
          />
          <circle
            cx="45.5"
            cy="29.5"
            r="4.2"
            fill="#5b2a86"
            stroke="#0d0b14"
            strokeWidth="3.5"
          />
        </motion.g>

        {/* Tiny skull nose triangle */}
        <path
          d="M 67 74 L 70 69 L 73 74 Z"
          fill="#5b2a86"
          stroke="#0d0b14"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* ── Shared sparkly chibi face ───────────────────── */}
        <ChibiFace cx={70} cy={63} eyeSpread={18} mood={mood} />
      </svg>
    </CharacterWrapper>
  );
}

