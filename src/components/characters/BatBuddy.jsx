// src/components/characters/BatBuddy.jsx
// ─────────────────────────────────────────────────────────────
//  <BatBuddy /> — Tiny original chibi bat with flappy wings.
//  Props: size, mood ("happy"|"shocked"|"sleepy"|"cheer"),
//         onClick, className
// ─────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { CharacterWrapper, ChibiFace } from "./ChibiFace";

export default function BatBuddy({
  size = 120,
  mood = "happy",
  onClick,
  className = "",
}) {
  return (
    <CharacterWrapper
      size={size}
      onClick={onClick}
      ariaLabel="BatBuddy the tiny bat"
      bobDistance={8}
      bobDuration={2.4}
      className={className}
    >
      <svg
        viewBox="0 0 140 140"
        className="w-full h-full overflow-visible drop-shadow-[0_6px_14px_rgba(255,79,163,0.35)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Left flappy wing ────────────────────────────── */}
        <motion.path
          style={{ originX: "46px", originY: "74px" }}
          animate={{ rotate: [-14, 16, -14] }}
          transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
          d="M 46 72
             C 24 54 10 62 12 78
             Q 20 74 26 84
             Q 33 78 40 86
             Z"
          fill="#5b2a86"
          stroke="#0d0b14"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />

        {/* ── Right flappy wing ───────────────────────────── */}
        <motion.path
          style={{ originX: "94px", originY: "74px" }}
          animate={{ rotate: [14, -16, 14] }}
          transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
          d="M 94 72
             C 116 54 130 62 128 78
             Q 120 74 114 84
             Q 107 78 100 86
             Z"
          fill="#5b2a86"
          stroke="#0d0b14"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />

        {/* ── Little bat ears ─────────────────────────────── */}
        <path
          d="M 44 48 L 38 22 L 58 38 Z"
          fill="#5b2a86"
          stroke="#0d0b14"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M 96 48 L 102 22 L 82 38 Z"
          fill="#5b2a86"
          stroke="#0d0b14"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Hot-pink inner ears */}
        <polygon points="45,42 42,29 53,39" fill="#ff4fa3" />
        <polygon points="95,42 98,29 87,39" fill="#ff4fa3" />

        {/* ── Plump round chibi bat body ──────────────────── */}
        <ellipse
          cx="70"
          cy="74"
          rx="31"
          ry="29"
          fill="#7a3fb0"
          stroke="#0d0b14"
          strokeWidth="4.5"
        />

        {/* Soft lilac belly patch */}
        <ellipse
          cx="70"
          cy="86"
          rx="16"
          ry="12"
          fill="#c9a8e0"
          opacity="0.45"
        />

        {/* Tiny feet */}
        <path
          d="M 58 102 L 55 110 M 61 102 L 62 110 M 82 102 L 85 110 M 79 102 L 78 110"
          stroke="#0d0b14"
          strokeWidth="3.8"
          strokeLinecap="round"
        />

        {/* ── Shared sparkly chibi face with tiny fangs ───── */}
        <ChibiFace cx={70} cy={68} eyeSpread={15} mood={mood} showFangs />
      </svg>
    </CharacterWrapper>
  );
}

