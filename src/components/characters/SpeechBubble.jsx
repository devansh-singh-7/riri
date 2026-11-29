// src/components/characters/SpeechBubble.jsx
// ─────────────────────────────────────────────────────────────
//  Reusable chibi comic speech bubble with thick rounded
//  outlines, optional speaker label, and directional tail.
//  Props: children, speaker, tail ("bottom"|"top"|"left"|"right"),
//         className
// ─────────────────────────────────────────────────────────────

import { motion } from "framer-motion";

const TAIL_CLASSES = {
  bottom: "left-1/2 -bottom-2.5 -translate-x-1/2 border-b-[3px] border-r-[3px] rotate-45",
  top:    "left-1/2 -top-2.5 -translate-x-1/2 border-t-[3px] border-l-[3px] rotate-45",
  left:   "-left-2.5 top-1/2 -translate-y-1/2 border-b-[3px] border-l-[3px] rotate-45",
  right:  "-right-2.5 top-1/2 -translate-y-1/2 border-t-[3px] border-r-[3px] rotate-45",
};

export default function SpeechBubble({
  children,
  speaker,
  tail = "bottom",
  className = "",
}) {
  const tailCls = TAIL_CLASSES[tail] ?? TAIL_CLASSES.bottom;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      className={`relative inline-block max-w-xs rounded-2xl px-4 py-3
        bg-[#1c112d] text-white border-[3px] border-[#0d0b14]
        shadow-[0_6px_0_#0d0b14,0_0_20px_rgba(255,79,163,0.22)]
        ${className}`}
    >
      {/* Inner lilac highlight ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[13px] border border-kuromi-lilac/35"
      />

      {speaker && (
        <span className="block text-[10px] font-sans font-extrabold uppercase tracking-[0.18em] text-kuromi-pink mb-0.5">
          {speaker}
        </span>
      )}

      <p className="relative font-sans text-sm leading-snug text-white/95">
        {children}
      </p>

      {/* Directional tail */}
      <span
        aria-hidden="true"
        className={`absolute w-4 h-4 bg-[#1c112d] border-[#0d0b14] ${tailCls}`}
      />
    </motion.div>
  );
}

