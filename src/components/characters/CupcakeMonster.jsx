// src/components/characters/CupcakeMonster.jsx
// ─────────────────────────────────────────────────────────────
//  <CupcakeMonster /> — Grumpy-cute cupcake with a cherry on top.
//  Props: size, mood ("happy"|"shocked"|"sleepy"|"cheer"),
//         onClick, className
// ─────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { CharacterWrapper, ChibiFace } from "./ChibiFace";

export default function CupcakeMonster({
  size = 120,
  mood = "happy",
  onClick,
  className = "",
}) {
  return (
    <CharacterWrapper
      size={size}
      onClick={onClick}
      ariaLabel="CupcakeMonster the grumpy-cute cupcake"
      bobDistance={5}
      bobDuration={3.4}
      className={className}
    >
      <svg
        viewBox="0 0 140 140"
        className="w-full h-full overflow-visible drop-shadow-[0_6px_14px_rgba(91,42,134,0.4)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Tiny stubby monster arms ────────────────────── */}
        <path
          d="M 32 84 Q 18 82 22 93 Q 26 98 35 94"
          fill="#c9a8e0"
          stroke="#0d0b14"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 108 84 Q 122 82 118 93 Q 114 98 105 94"
          fill="#c9a8e0"
          stroke="#0d0b14"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* ── Cupcake wrapper ─────────────────────────────── */}
        <path
          d="M 34 78 L 44 116 Q 70 122 96 116 L 106 78 Z"
          fill="#5b2a86"
          stroke="#0d0b14"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Wrapper ribs */}
        <line x1="53" y1="82" x2="56" y2="115" stroke="#0d0b14" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        <line x1="70" y1="82" x2="70" y2="117" stroke="#0d0b14" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        <line x1="87" y1="82" x2="84" y2="115" stroke="#0d0b14" strokeWidth="3" strokeLinecap="round" opacity="0.45" />

        {/* ── Fluffy frosting dome ────────────────────────── */}
        <path
          d="M 28 76
             C 24 62 36 52 46 54
             C 48 38 62 32 70 32
             C 78 32 92 38 94 54
             C 104 52 116 62 112 76
             Q 98 85 84 78
             Q 70 86 56 78
             Q 42 85 28 76 Z"
          fill="#c9a8e0"
          stroke="#0d0b14"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Hot-pink frosting drizzle accent */}
        <path
          d="M 46 46 Q 70 36 94 46"
          fill="none"
          stroke="#ff4fa3"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* ── Cherry on top (wiggles gently) ──────────────── */}
        <motion.g
          style={{ originX: "70px", originY: "32px" }}
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M 70 22 Q 74 12 82 10"
            fill="none"
            stroke="#0d0b14"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="70"
            cy="26"
            r="9.5"
            fill="#ff4fa3"
            stroke="#0d0b14"
            strokeWidth="4"
          />
          <circle cx="67" cy="23" r="2.5" fill="#ffffff" />
        </motion.g>

        {/* ── Grumpy-cute brows (subtle, keeps mood clear) ── */}
        {mood !== "cheer" && mood !== "sleepy" && (
          <g stroke="#0d0b14" strokeWidth="3.4" strokeLinecap="round">
            <line x1="46" y1="53" x2="57" y2="57" />
            <line x1="94" y1="53" x2="83" y2="57" />
          </g>
        )}

        {/* ── Shared sparkly chibi face with tiny fangs ───── */}
        <ChibiFace cx={70} cy={65} eyeSpread={17} mood={mood} showFangs />
      </svg>
    </CharacterWrapper>
  );
}

