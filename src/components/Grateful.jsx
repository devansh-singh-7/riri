// src/components/Grateful.jsx
// ─────────────────────────────────────────────────────────────
//  "Things I'm Grateful For" section.
//
//  • A night-sky box of floating, tappable gift boxes & stars
//    (zero hearts).
//  • Tapping a target pops it with a local sparkle burst and
//    reveals a sticker-style card (title, text, optional photo).
//  • Tracks progress ("3/6 gifts opened").
//  • Opening the final item triggers confetti, a bonus banner,
//    and renders the final card as a "Certified Best Friend /
//    Big Sis: Riya Singh Randhawa" certificate with a tappable
//    wiggling stamp.
//  • Mobile-first (390 px), keyboard accessible, ≥ 44 px targets.
// ─────────────────────────────────────────────────────────────

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useRef, useState } from "react";
import content from "../data/content";
import PlaceholderImage from "./PlaceholderImage";

// ── Sky target SVGs (gift box & star, no hearts) ─────────────
function GiftIcon({ opened }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-8 h-8 drop-shadow-[0_4px_10px_rgba(255,79,163,0.45)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Box body */}
      <rect
        x="8"
        y="20"
        width="32"
        height="22"
        rx="4"
        fill={opened ? "#5b2a86" : "#ff4fa3"}
        stroke="#ffffff"
        strokeWidth="2"
      />
      {/* Lid */}
      <rect
        x="5"
        y="14"
        width="38"
        height="8"
        rx="3"
        fill={opened ? "#7c3aed" : "#c9a8e0"}
        stroke="#ffffff"
        strokeWidth="2"
      />
      {/* Vertical ribbon */}
      <rect x="21.5" y="14" width="5" height="28" fill="#ffffff" opacity="0.9" />
      {/* Bow loops */}
      <ellipse
        cx="19"
        cy="10.5"
        rx="5.5"
        ry="3.5"
        transform="rotate(-18 19 10.5)"
        fill="#ffffff"
      />
      <ellipse
        cx="29"
        cy="10.5"
        rx="5.5"
        ry="3.5"
        transform="rotate(18 29 10.5)"
        fill="#ffffff"
      />
      <circle cx="24" cy="12" r="2.5" fill="#ff4fa3" />
    </svg>
  );
}

function StarIcon({ opened }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-8 h-8 drop-shadow-[0_4px_12px_rgba(201,168,224,0.55)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 4L29.6 16.8L43.5 18.2L33 27.4L36.1 41L24 33.8L11.9 41L15 27.4L4.5 18.2L18.4 16.8L24 4Z"
        fill={opened ? "#5b2a86" : "#c9a8e0"}
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="3.5" fill={opened ? "#c9a8e0" : "#ff4fa3"} />
    </svg>
  );
}

// ── Local sparkle burst on pop ───────────────────────────────
const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function SparkleBurst({ burstKey }) {
  if (!burstKey) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      {BURST_ANGLES.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const dist = idx % 2 === 0 ? 36 : 26;
        const tx = Math.cos(rad) * dist;
        const ty = Math.sin(rad) * dist;

        return (
          <motion.span
            key={deg}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
            animate={{ x: tx, y: ty, scale: [0.4, 1.2, 0], opacity: [1, 1, 0] }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute text-xs select-none"
            style={{ color: idx % 2 === 0 ? "#ff4fa3" : "#c9a8e0" }}
          >
            ✦
          </motion.span>
        );
      })}
    </div>
  );
}

// ── Certificate Easter-Egg Card ──────────────────────────────
function CertificateCard({ item }) {
  const [wiggleKey, setWiggleKey] = useState(0);

  return (
    <motion.div
      key="certificate-card"
      initial={{ opacity: 0, scale: 0.9, y: 18, rotate: -1.5 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: -0.6 }}
      exit={{ opacity: 0, scale: 0.92, y: -12 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="relative rounded-3xl bg-[#161024] text-white p-5 sm:p-6
        border-4 border-white shadow-[0_14px_40px_rgba(255,79,163,0.28)]"
    >
      {/* Inner ornate dashed frame */}
      <div className="rounded-2xl border-2 border-dashed border-kuromi-lilac/60 p-4 sm:p-5 relative">
        {/* Corner stars */}
        <span aria-hidden="true" className="absolute top-2 left-3 text-kuromi-pink text-xs">✦</span>
        <span aria-hidden="true" className="absolute top-2 right-3 text-kuromi-pink text-xs">✦</span>
        <span aria-hidden="true" className="absolute bottom-2 left-3 text-kuromi-lilac text-xs">✦</span>
        <span aria-hidden="true" className="absolute bottom-2 right-3 text-kuromi-lilac text-xs">✦</span>

        <p className="text-[10px] font-sans font-bold tracking-[0.26em] uppercase text-kuromi-pink text-center mb-2">
          Official Kuromi Seal of Approval
        </p>

        <h3 className="font-display text-xl sm:text-2xl text-center text-white leading-snug mb-3">
          Certified Best Friend / Big Sis:
          <span className="block italic text-kuromi-lilac mt-1">
            Mataji
          </span>
        </h3>

        <div className="h-px bg-gradient-to-r from-transparent via-kuromi-pink/50 to-transparent my-3" />

        {/* Underlying grateful note */}
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-kuromi-lilac/80 text-center mb-1">
          {item.title}
        </p>
        <p className="font-sans text-sm text-white/80 text-center leading-relaxed mb-4">
          {item.text}
        </p>

        {item.photo && (
          <div className="mb-4 rounded-xl overflow-hidden border-2 border-white/80">
            <PlaceholderImage src={item.photo} alt={item.title} aspectRatio="16/10" />
          </div>
        )}

        {/* Interactive wiggling stamp */}
        <div className="flex flex-col items-center gap-1.5 mt-2">
          <motion.button
            type="button"
            onClick={() => setWiggleKey((k) => k + 1)}
            key={wiggleKey}
            initial={wiggleKey > 0 ? { rotate: 0, scale: 1 } : false}
            animate={
              wiggleKey > 0
                ? {
                    rotate: [0, -16, 16, -12, 12, -5, 0],
                    scale: [1, 1.18, 1.08, 1.12, 1],
                  }
                : { rotate: -6, scale: 1 }
            }
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            aria-label="Certified stamp — tap to wiggle"
            className="min-w-[44px] min-h-[44px] px-4 py-2 rounded-full
              border-2 border-kuromi-pink bg-kuromi-pink/15
              text-kuromi-pink font-sans font-extrabold text-xs tracking-widest uppercase
              shadow-[0_0_18px_rgba(255,79,163,0.35)]
              cursor-pointer select-none
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            ★ 100% CERTIFIED ★
          </motion.button>
          <span className="text-[10px] font-sans text-kuromi-lilac/50">
            tap the stamp!
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ── Standard Sticker Card ────────────────────────────────────
function StickerCard({ item, index }) {
  const tilt = index % 2 === 0 ? -1.2 : 1.2;

  return (
    <motion.div
      key={`sticker-${index}`}
      initial={{ opacity: 0, scale: 0.88, y: 18, rotate: tilt * 2 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: tilt }}
      exit={{ opacity: 0, scale: 0.9, y: -12 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="relative rounded-3xl bg-gradient-to-br from-[#231438] to-[#140d22]
        p-5 sm:p-6 border-4 border-white
        shadow-[0_12px_34px_rgba(0,0,0,0.5),0_0_24px_rgba(91,42,134,0.35)]"
    >
      {/* Sticker corner badge */}
      <span
        className="inline-flex items-center gap-1 rounded-full px-3 py-1 mb-3
          bg-kuromi-pink text-white text-[11px] font-sans font-bold tracking-wide"
      >
        ✦ Gift #{index + 1}
      </span>

      <h3 className="font-display text-2xl text-white leading-snug mb-2">
        {item.title}
      </h3>

      <p className="font-sans text-sm sm:text-base text-kuromi-lilac/90 leading-relaxed">
        {item.text}
      </p>

      {item.photo && (
        <div className="mt-4 rounded-2xl overflow-hidden border-2 border-white/80">
          <PlaceholderImage
            src={item.photo}
            alt={item.title}
            aspectRatio="16/10"
          />
        </div>
      )}
    </motion.div>
  );
}

// ── Background twinkling dots for the sky ────────────────────
const SKY_DOTS = [
  { x: 10, y: 16, s: 3, d: 0.2 },
  { x: 26, y: 8,  s: 2, d: 1.1 },
  { x: 45, y: 22, s: 3, d: 0.6 },
  { x: 72, y: 12, s: 2, d: 1.8 },
  { x: 88, y: 24, s: 3, d: 0.4 },
  { x: 16, y: 68, s: 2, d: 1.4 },
  { x: 54, y: 78, s: 3, d: 0.9 },
  { x: 82, y: 72, s: 2, d: 1.6 },
  { x: 36, y: 48, s: 2, d: 2.0 },
  { x: 64, y: 52, s: 3, d: 0.5 },
];

// ─────────────────────────────────────────────────────────────
//  Main <Grateful /> Section
// ─────────────────────────────────────────────────────────────
export default function Grateful() {
  const items = content.grateful ?? [];
  const total = items.length;

  const [openedIndices, setOpenedIndices] = useState(() => new Set());
  const [activeIndex, setActiveIndex] = useState(null);
  const [certificateIndex, setCertificateIndex] = useState(null);
  const [burstKeys, setBurstKeys] = useState({});
  const confettiFiredRef = useRef(false);

  const openedCount = openedIndices.size;
  const allOpened = total > 0 && openedCount === total;
  const progressPct = total > 0 ? Math.round((openedCount / total) * 100) : 0;

  // Deterministic float params per sky item
  const floatParams = useMemo(
    () =>
      items.map((_, i) => ({
        duration: 3.4 + (i % 3) * 0.7,
        delay: i * 0.35,
        yOffset: i % 2 === 0 ? -9 : -7,
        rot: i % 2 === 0 ? 4 : -4,
      })),
    [items]
  );

  const handleTap = useCallback(
    (index) => {
      // Trigger local sparkle burst
      setBurstKeys((prev) => ({ ...prev, [index]: (prev[index] || 0) + 1 }));
      setActiveIndex(index);

      setOpenedIndices((prev) => {
        if (prev.has(index)) return prev;
        const next = new Set(prev);
        next.add(index);

        // Check if this tap completes the entire sky
        if (next.size === total) {
          setCertificateIndex(index);

          if (!confettiFiredRef.current) {
            confettiFiredRef.current = true;
            confetti({
              particleCount: 110,
              spread: 85,
              origin: { y: 0.6 },
              colors: ["#ff4fa3", "#5b2a86", "#c9a8e0", "#ffffff"],
            });
          }
        }
        return next;
      });
    },
    [total]
  );

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const isCertificate =
    activeIndex !== null && certificateIndex !== null && activeIndex === certificateIndex;

  return (
    <section
      id="grateful"
      className="relative z-10 py-24 px-5 overflow-x-clip"
    >
      <div className="mx-auto max-w-md">
        {/* ── Chapter badge ───────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-sans font-semibold tracking-[0.22em]
            uppercase text-kuromi-pink mb-3 text-center"
        >
          Chapter II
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
          Things I&apos;m Grateful For
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-sans text-sm text-kuromi-lilac/75 text-center mb-6"
        >
          Tap the floating gifts &amp; stars in the sky to unwrap them ✨
        </motion.p>

        {/* ── Progress tracker ────────────────────────────── */}
        <div
          className="mb-6 flex flex-col items-center gap-2"
          aria-live="polite"
        >
          <div className="flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.16em] uppercase text-kuromi-lilac/90">
            <span className="text-kuromi-pink" aria-hidden="true">✦</span>
            <span>
              {openedCount} of {total} unwrapped
            </span>
            <span className="text-kuromi-pink" aria-hidden="true">✦</span>
          </div>

          <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-kuromi-pink to-kuromi-lilac"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ type: "spring", stiffness: 160, damping: 22 }}
            />
          </div>
        </div>

        {/* ── Night sky of floating gifts & stars ─────────── */}
        <div
          className="relative rounded-3xl p-5 sm:p-6 mb-6 overflow-hidden
            border border-kuromi-purple/40
            bg-gradient-to-b from-[#170f26] via-[#110c1d] to-[#0d0b14]
            shadow-[inset_0_0_40px_rgba(91,42,134,0.28)]"
        >
          {/* Twinkling background dots */}
          {SKY_DOTS.map((dot, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full bg-kuromi-lilac"
              style={{
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                width: dot.s,
                height: dot.s,
              }}
              animate={{ opacity: [0.2, 0.85, 0.2] }}
              transition={{
                duration: 2.4,
                delay: dot.d,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Balanced 2x3 / 3x2 grid of ≥ 44px floating targets */}
          <div className="relative z-10 grid grid-cols-3 gap-4 sm:gap-6 py-4 place-items-center">
            {items.map((item, i) => {
              const isOpened = openedIndices.has(i);
              const isSelected = activeIndex === i;
              const isGift = i % 2 === 0;
              const fp = floatParams[i];

              return (
                <div
                  key={i}
                  className={`relative flex items-center justify-center ${
                    i % 2 === 1 ? "translate-y-3" : "-translate-y-1"
                  }`}
                >
                  <motion.button
                    type="button"
                    onClick={() => handleTap(i)}
                    aria-label={
                      isOpened
                        ? `Re-read gift ${i + 1}: ${item.title}`
                        : `Open gift ${i + 1} of ${total}`
                    }
                    aria-pressed={isSelected}
                    animate={{
                      y: [0, fp.yOffset, 0],
                      rotate: [0, fp.rot, 0],
                    }}
                    transition={{
                      duration: fp.duration,
                      delay: fp.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.14 }}
                    whileTap={{ scale: 0.86 }}
                    className={`relative min-w-[56px] min-h-[56px] w-14 h-14
                      rounded-2xl flex items-center justify-center
                      cursor-pointer select-none transition-colors
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-kuromi-pink focus-visible:ring-offset-2
                      focus-visible:ring-offset-kuromi-black
                      ${
                        isSelected
                          ? "bg-kuromi-pink/20 ring-2 ring-kuromi-pink/80"
                          : isOpened
                            ? "bg-kuromi-purple/20 border border-kuromi-lilac/30"
                            : "bg-white/5 hover:bg-white/10 border border-white/10"
                      }`}
                  >
                    {isGift ? (
                      <GiftIcon opened={isOpened} />
                    ) : (
                      <StarIcon opened={isOpened} />
                    )}

                    {/* Tiny opened check indicator */}
                    {isOpened && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full
                          bg-kuromi-pink text-white text-[9px] font-bold
                          flex items-center justify-center shadow"
                      >
                        ✓
                      </span>
                    )}

                    <SparkleBurst burstKey={burstKeys[i]} />
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Bonus banner when all gifts are opened ──────── */}
        <AnimatePresence>
          {allOpened && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="mb-6 rounded-2xl px-4 py-3 text-center
                bg-gradient-to-r from-kuromi-pink/20 via-kuromi-purple/30 to-kuromi-pink/20
                border border-kuromi-pink/50 shadow-[0_0_24px_rgba(255,79,163,0.2)]"
            >
              <p className="font-display italic text-base sm:text-lg text-white">
                {content.gratefulBonus ||
                  "thanks for being the best big sis/mataji ever ❤️✨"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Active sticker card / certificate slot ──────── */}
        <div aria-live="polite" className="min-h-[160px]">
          <AnimatePresence mode="wait">
            {activeItem ? (
              isCertificate ? (
                <CertificateCard key="cert" item={activeItem} />
              ) : (
                <StickerCard
                  key={`card-${activeIndex}`}
                  item={activeItem}
                  index={activeIndex}
                />
              )
            ) : (
              <motion.div
                key="empty-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl border-2 border-dashed border-kuromi-purple/35
                  py-10 px-6 text-center"
              >
                <p className="font-sans text-sm text-kuromi-lilac/60 italic">
                  Pick any floating gift or star above to reveal a note ✦
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Decorative divider ───────────────────────────── */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25 }}
          style={{ transformOrigin: "left" }}
          className="mt-14 h-px bg-gradient-to-r
            from-transparent via-kuromi-purple/50 to-transparent"
        />
      </div>
    </section>
  );
}

