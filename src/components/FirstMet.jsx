// src/components/FirstMet.jsx
// ─────────────────────────────────────────────────────────────
//  "The Day Our Chaos Found Each Other" section.
//
//  Layout (mobile-first, 390 px):
//   • Chapter badge + title  — whileInView slide-up
//   • Photo stack (1–3 tilted polaroid cards, overlapping)
//   • Date pill
//   • Story paragraphs       — staggered whileInView slide-up
//
//  Each PolaroidCard:
//   • Slight random tilt + horizontal stack offset (CSS)
//   • Tape strip (plain div, stays put during flip)
//   • 3-D Y-axis flip on click / tap → shows caption on back
//   • Vertical parallax driven by section's useScroll progress
// ─────────────────────────────────────────────────────────────

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import content from "../data/content";
import PlaceholderImage from "./PlaceholderImage";

const { firstMet } = content;

// ── Fallback placeholder cards when photos[] is empty ────────
const DEFAULT_PLACEHOLDERS = [
  {
    src: null,
    alt: "Us on the day we met",
    caption: "The beginning of something chaotic and wonderful ❤️",
  },
  {
    src: null,
    alt: "The aftermath",
    caption: "We already knew there was no going back ✨",
  },
];

// ── Static stack layout per photo count ─────────────────────
//  tilt  : CSS rotation in degrees
//  ox    : horizontal offset from centre (px)
//  oy    : vertical offset from top of container (px)
const STACK_LAYOUTS = {
  1: [{ tilt: -3,  ox: 0,   oy: 0  }],
  2: [
    { tilt: -7,  ox: -18, oy: 12 },
    { tilt:  5,  ox:  18, oy: 0  },
  ],
  3: [
    { tilt: -8,  ox: -26, oy: 14 },
    { tilt:  1,  ox:  0,  oy: 0  },
    { tilt:  7,  ox:  26, oy: 16 },
  ],
};

// ── Parallax travel range per card (px): [enter, exit] ───────
const PARALLAX_RANGES = [[26, -26], [40, -14], [12, -40]];

// ── Tape visual config per card index ───────────────────────
const TAPE_SWATCHES = [
  { bg: "rgba(255,248,180,0.70)", rot:  2, w: 54 },
  { bg: "rgba(195,170,255,0.62)", rot: -3, w: 48 },
  { bg: "rgba(255,170,210,0.62)", rot:  1, w: 52 },
];

// Polaroid card dimensions (px) — fixed so we can calculate container height
const CARD_W = 180;
const CARD_PHOTO_H = CARD_W;    // square photo inside the card
const CARD_STRIP_H = 48;        // white strip below the photo
const CARD_PAD = 8;             // p-2 total (4 each side)
const CARD_H = CARD_PHOTO_H + CARD_STRIP_H + CARD_PAD;   // ≈ 236 px

// ─────────────────────────────────────────────────────────────
//  PolaroidCard
// ─────────────────────────────────────────────────────────────
function PolaroidCard({ photo, layout, parallaxRange, scrollYProgress, zBase, tape }) {
  const [flipped, setFlipped] = useState(false);

  // Scroll-driven vertical parallax (independent per card)
  const y = useTransform(scrollYProgress, [0, 1], parallaxRange);

  const handleFlip = () => setFlipped((f) => !f);

  return (
    /*
     * Outer: plain div handles tilt + stack position via CSS transform.
     * Keeps perspective OUTSIDE the tilted element so the 3-D flip
     * renders correctly regardless of card rotation.
     */
    <div
      className="absolute"
      style={{
        left: "50%",
        marginLeft: layout.ox - CARD_W / 2,  // centre then offset
        top: layout.oy,
        transform: `rotate(${layout.tilt}deg)`,
        transformOrigin: "bottom center",
        zIndex: flipped ? 30 : zBase,
      }}
    >
      {/* ── Tape strip (not part of the 3-D subtree) ─────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -11,
          left: "50%",
          transform: `translateX(-50%) rotate(${tape.rot}deg)`,
          width: tape.w,
          height: 20,
          background: tape.bg,
          borderRadius: 3,
          boxShadow: "0 1px 6px rgba(0,0,0,0.14)",
          zIndex: 5,
        }}
      />

      {/* ── Perspective wrapper ───────────────────────────── */}
      <div style={{ perspective: "1100px" }}>
        {/*
         * motion.div:
         *  • `y`         — parallax motion value (from useTransform)
         *  • `animate`   — rotateY flip driven by state
         *  • `style`     — transformStyle: preserve-3d keeps children in 3-D space
         */}
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={flipped ? "Tap to see front" : "Tap to see caption"}
          onClick={handleFlip}
          onKeyDown={(e) =>
            (e.key === "Enter" || e.key === " ") && handleFlip()
          }
          animate={{ rotateY: flipped ? 180 : 0 }}
          style={{
            y,
            width: CARD_W,
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
            position: "relative",
          }}
          transition={{ type: "spring", stiffness: 155, damping: 22 }}
          whileTap={{ scale: 0.96 }}
          className="cursor-pointer select-none rounded-sm"
        >
          {/* ── FRONT ──────────────────────────────────────── */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="bg-white p-2 rounded-sm
              shadow-[0_12px_38px_rgba(0,0,0,0.42),0_2px_8px_rgba(0,0,0,0.18)]"
          >
            {/* Photo area */}
            <div
              style={{ aspectRatio: "1/1", overflow: "hidden" }}
              className="bg-gray-100"
            >
              <PlaceholderImage
                src={photo.src ?? null}
                alt={photo.alt ?? "Photo"}
                aspectRatio="1/1"
                className="w-full h-full object-cover"
              />
            </div>

            {/* White strip — polaroid label */}
            <p
              className="mt-1.5 text-center text-[10px] text-gray-400
                font-sans italic leading-tight truncate px-1"
              style={{ height: CARD_STRIP_H - 20 }}
            >
              {photo.alt ?? ""}
            </p>
          </div>

          {/* ── BACK ───────────────────────────────────────── */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              // Static 180 ° so it starts face-down; parent animates 0→180
              transform: "rotateY(180deg)",
              position: "absolute",
              inset: 0,
            }}
            className="bg-white rounded-sm
              shadow-[0_12px_38px_rgba(0,0,0,0.42),0_2px_8px_rgba(0,0,0,0.18)]
              flex flex-col items-center justify-center gap-3 p-5"
          >
            {/* Faint lined paper texture lines */}
            <div
              aria-hidden="true"
              className="absolute inset-x-5 top-5 bottom-5 flex flex-col justify-evenly pointer-events-none"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-px bg-blue-100/60" />
              ))}
            </div>

            <span className="text-2xl select-none relative">📷</span>
            <p
              className="font-display italic text-[13px] text-gray-600
                text-center leading-relaxed relative"
            >
              {photo.caption ?? photo.alt ?? "A moment to remember."}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  PhotoStack — positions and renders 1–3 polaroid cards
// ─────────────────────────────────────────────────────────────
function PhotoStack({ photos, scrollYProgress }) {
  const display = photos.length ? photos.slice(0, 3) : DEFAULT_PLACEHOLDERS;
  const count   = Math.min(display.length, 3);
  const layouts = STACK_LAYOUTS[count] ?? STACK_LAYOUTS[1];

  // Height: tallest card position + card height + parallax travel buffer
  const maxOy  = Math.max(...layouts.map((l) => l.oy), 0);
  const travel = Math.max(...PARALLAX_RANGES.map(([a]) => Math.abs(a)));
  const containerH = CARD_H + maxOy + travel + 24;

  return (
    <div className="relative mx-auto w-full" style={{ height: containerH }}>
      {display.map((photo, i) => (
        <PolaroidCard
          key={i}
          photo={photo}
          layout={layouts[i]}
          parallaxRange={PARALLAX_RANGES[i % PARALLAX_RANGES.length]}
          scrollYProgress={scrollYProgress}
          zBase={i + 1}
          tape={TAPE_SWATCHES[i % TAPE_SWATCHES.length]}
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
//  FirstMet
// ─────────────────────────────────────────────────────────────
export default function FirstMet() {
  const sectionRef = useRef(null);

  // Tracks section's journey through the viewport: 0 (enters bottom)→1 (exits top)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Split story on paragraph breaks for staggered reveal
  const textBlocks = firstMet.story
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (!textBlocks.length) textBlocks.push(firstMet.story);

  return (
    <section
      ref={sectionRef}
      id="first-met"
      className="relative z-10 py-24 px-5 overflow-x-clip"
    >
      <div className="mx-auto max-w-md">

        {/* ── Chapter badge ───────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-sans font-semibold tracking-[0.22em]
            uppercase text-kuromi-pink mb-3 text-center"
        >
          Chapter I
        </motion.p>

        {/* ── Section title ────────────────────────────────── */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-4xl text-center
            leading-snug text-white mb-10"
        >
          {firstMet.title}
        </motion.h2>

        {/* ── Polaroid photo stack ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <PhotoStack
            photos={firstMet.photos ?? []}
            scrollYProgress={scrollYProgress}
          />
        </motion.div>

        {/* ── Flip hint (fades out after first viewport entry) */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="text-center text-[11px] text-kuromi-lilac/40
            font-sans mt-2 mb-4 tracking-wide"
        >
          tap a photo to flip it ✦
        </motion.p>

        {/* ── Dateline stamp (replaces generic pill) ──────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <span className="h-px w-8 bg-kuromi-pink/40" aria-hidden="true" />
          <span className="font-display italic text-sm text-kuromi-lilac tracking-wide">
            {firstMet.date}
          </span>
          <span className="h-px w-8 bg-kuromi-pink/40" aria-hidden="true" />
        </motion.div>

        {/* ── Story paragraphs — staggered whileInView ─────── */}
        <div className="space-y-5">
          {textBlocks.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.65,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-sans text-base leading-[1.8] text-white/80"
            >
              {/* Opening quote mark on first paragraph */}
              {i === 0 && (
                <span
                  aria-hidden="true"
                  className="font-display text-kuromi-pink text-3xl
                    leading-none mr-1 align-top select-none"
                >
                  "
                </span>
              )}
              {para}
              {/* Closing mark on last paragraph */}
              {i === textBlocks.length - 1 && (
                <span
                  aria-hidden="true"
                  className="font-display text-kuromi-pink text-3xl
                    leading-none ml-1 align-bottom select-none"
                >
                  "
                </span>
              )}
            </motion.p>
          ))}
        </div>

        {/* ── Decorative divider ───────────────────────────── */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="mt-14 h-px bg-gradient-to-r
            from-transparent via-kuromi-purple/50 to-transparent"
        />
      </div>
    </section>
  );
}

