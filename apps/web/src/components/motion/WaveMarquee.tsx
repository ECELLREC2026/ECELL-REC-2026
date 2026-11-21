"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useId, useRef } from "react";

/**
 * A line of giant capitals riding a wave, sliding along it as the page
 * scrolls (after the "When life gets messy" band on sweet-tape.com).
 * Decorative: pass text that also appears as normal copy nearby.
 */
export function WaveMarquee({ text, className }: { text: string; className?: string }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const offset = useTransform(progress, [0, 1], ["0%", "-50%"]);
  const line = `${text} • `.repeat(6).toUpperCase();

  return (
    <div ref={ref} aria-hidden className={className}>
      <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMid slice" className="block h-[clamp(9rem,20vw,17rem)] w-full overflow-visible">
        <defs>
          <path id={`${id}-wave`} d="M-200 190 C 200 40 520 40 820 130 C 1120 220 1400 200 1700 70" />
        </defs>
        <text className="fill-ink font-display" fontSize="92" fontWeight="800">
          <motion.textPath href={`#${id}-wave`} startOffset={reduced ? "0%" : offset}>
            {line}
          </motion.textPath>
        </text>
      </svg>
    </div>
  );
}
