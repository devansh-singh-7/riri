// src/components/Future.jsx
// ─────────────────────────────────────────────────────────────
//  "Where We're Headed" — Chapter III.
//
//  • A winding SVG road/path that draws itself as you scroll
//    via Framer Motion's `useScroll` + `pathLength`.
//  • Milestone stops along the road read from `content.future`,
//    each popping in with a spring animation and a cute icon
//    (star, passport, camera, sparkles).
//  • Ends at a glowing star gate leading to the finale.
//  • Mobile-first (390 px), playful and sisterly tone.
// ─────────────────────────────────────────────────────────────

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLenis } from "../context/LenisContext";
import content from "../data/content";
import { ChibiDuo } from "./characters";

// ── Cute Milestone Icons (no hearts) ─────────────────────────
function MilestoneIcon({ name }) {
  switch (name) {
    case "passport":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 text-kuromi-pink"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <circle cx="12" cy="10" r="3" />
          <path d="M9 10h6M12 7a4.5 4.5 0 0 1 0 6M12 7a4.5 4.5 0 0 0 0 6" />
          <path d="M9 16.5h6" />
        </svg>
      );

    case "camera":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 text-kuromi-lilac"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
          <circle cx="12" cy="12.5" r="3.2" />
          <circle cx="17" cy="9" r="0.6" fill="currentColor" />
        </svg>
      );

    case "sparkles":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 text-kuromi-pink"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M11 2l1.6 5.4L18 9l-5.4 1.6L11 16l-1.6-5.4L4 9l5.4-1.6L11 2Z" />
          <path d="M18.5 13l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
        </svg>
      );

    case "star":
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 text-kuromi-lilac"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.5l2.7 5.7 6.3.9-4.5 4.4 1.1 6.2L12 16.7l-5.6 3 1.1-6.2L3 9.1l6.3-.9L12 2.5Z" />
        </svg>
      );
  }
}

const FALLBACK_ICONS = ["star", "passport", "camera", "sparkles"];

// Winding vertical road path in a 100x100 normalized viewBox.
// vectorEffect="non-scaling-stroke" keeps the stroke width crisp.
const ROAD_PATH =
  "M 50 0 C 82 14, 82 26, 50 34 C 18 42, 18 56, 50 66 C 82 76, 82 88, 50 100";

export default function Future({ nextSectionId = "finale" }) {
  const pathAreaRef = useRef(null);
  const lenisRef = useLenis();
  const stops = content.future ?? [];

  // Progress from 0 -> 1 as the road container travels through the viewport
  const { scrollYProgress } = useScroll({
    target: pathAreaRef,
    offset: ["start 78%", "end 72%"],
  });

  // Walking duo moves gently across the road as you scroll
  const duoX = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 18, 0]);

  const handleGateClick = () => {
    const lenis = lenisRef?.current;
    if (lenis) {
      lenis.scrollTo(`#${nextSectionId}`, { duration: 1.4, offset: 0 });
    } else {
      document
        .getElementById(nextSectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="future"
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
          Chapter III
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
          Our Future Forecast
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-sans text-sm text-kuromi-lilac/75 text-center mb-6"
        >
          Scroll down the road to see what&apos;s next for us ✨
        </motion.p>

        {/* ── Walking Chibi Duo (tap for high-five!) ───────── */}
        <motion.div
          style={{ x: duoX }}
          className="flex flex-col items-center mb-8"
        >
          <ChibiDuo size={92} carryingGift walking />
          <span className="text-[11px] font-sans text-kuromi-lilac/55 italic mt-1">
            tap us for a high-five ✦
          </span>
        </motion.div>

        {/* ── Winding road + milestone stops ──────────────── */}
        <div ref={pathAreaRef} className="relative py-4">
          {/* Background SVG road */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="future-road-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff4fa3" />
                <stop offset="50%" stopColor="#c9a8e0" />
                <stop offset="100%" stopColor="#5b2a86" />
              </linearGradient>
            </defs>

            {/* Faint dashed guide track */}
            <path
              d={ROAD_PATH}
              fill="none"
              stroke="rgba(201,168,224,0.18)"
              strokeWidth="3"
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />

            {/* Scroll-drawn glowing road */}
            <motion.path
              d={ROAD_PATH}
              fill="none"
              stroke="url(#future-road-grad)"
              strokeWidth="4"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              style={{
                pathLength: scrollYProgress,
                filter: "drop-shadow(0 0 8px rgba(255,79,163,0.55))",
              }}
            />
          </svg>

          {/* Milestone stops */}
          <div className="relative z-10 space-y-12">
            {stops.map((stop, i) => {
              const iconName =
                stop.icon ?? FALLBACK_ICONS[i % FALLBACK_ICONS.length];
              const isEven = i % 2 === 0;

              return (
                <div
                  key={stop.title ?? i}
                  className={`flex items-start gap-4 ${
                    isEven ? "flex-row" : "flex-row-reverse sm:text-right"
                  }`}
                >
                  {/* Node badge on the path */}
                  <motion.div
                    initial={{ scale: 0, rotate: -18 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 18,
                      delay: 0.05,
                    }}
                    className="shrink-0 w-13 h-13 rounded-full
                      bg-[#170f26] border-2 border-kuromi-pink/80
                      shadow-[0_0_20px_rgba(255,79,163,0.35)]
                      flex items-center justify-center mt-1"
                  >
                    <MilestoneIcon name={iconName} />
                  </motion.div>

                  {/* Stop card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 20,
                      delay: 0.12,
                    }}
                    className="flex-1 rounded-2xl p-4 sm:p-5
                      bg-[#150e23]/90 backdrop-blur-sm
                      border border-kuromi-purple/45
                      shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                  >
                    <span
                      className="inline-block text-[10px] font-sans font-bold
                        tracking-[0.2em] uppercase text-kuromi-pink/90 mb-1"
                    >
                      Stop 0{i + 1}
                    </span>

                    <h3 className="font-display text-xl text-white leading-snug mb-1.5">
                      {stop.title}
                    </h3>

                    <p className="font-sans text-sm text-kuromi-lilac/85 leading-relaxed">
                      {stop.text}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Glowing star gate leading to the finale ─────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <motion.button
            type="button"
            onClick={handleGateClick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(255,79,163,0.4), 0 0 42px rgba(91,42,134,0.35)",
                "0 0 32px rgba(255,79,163,0.75), 0 0 64px rgba(201,168,224,0.45)",
                "0 0 20px rgba(255,79,163,0.4), 0 0 42px rgba(91,42,134,0.35)",
              ],
            }}
            transition={{
              boxShadow: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
            }}
            aria-label="Continue to the finale"
            className="min-w-[56px] min-h-[56px] px-6 py-3 rounded-full
              bg-gradient-to-r from-kuromi-purple via-[#7b3ab2] to-kuromi-pink
              border-2 border-white/80 text-white
              flex items-center gap-2.5 cursor-pointer select-none
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-white shrink-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2l2.4 5.6L20 10l-5.6 2.4L12 18l-2.4-5.6L4 10l5.6-2.4L12 2Z" />
            </svg>
            <span className="font-sans text-xs font-extrabold tracking-[0.18em] uppercase">
              Next Stop: Finale
            </span>
          </motion.button>

          <span className="font-sans text-[11px] text-kuromi-lilac/50 italic">
            almost at the end, big sis ✦
          </span>
        </motion.div>
      </div>
    </section>
  );
}

