"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "./Reveal";

type SplitHeadlineProps = {
  lines: ReactNode[];
  /** Delay before the first line starts, in seconds. */
  delay?: number;
  lineClassName?: string;
};

/**
 * Reveals a headline line by line, each sliding up from behind a mask.
 * Render it inside the heading element (`<h1>`) so semantics are preserved.
 */
export function SplitHeadline({
  lines,
  delay = 0.1,
  lineClassName,
}: SplitHeadlineProps) {
  return (
    <>
      {lines.map((line, i) => (
        <span
          key={i}
          className={`block overflow-hidden pb-[0.08em] ${lineClassName ?? ""}`}
        >
          <motion.span
            className="block will-change-transform"
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </>
  );
}
