"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "./Reveal";

/**
 * Unmasks an image from its centre as it scrolls into view.
 * With reduced motion the reveal completes instantly.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(10% 10% 10% 10%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={
        reduce ? { duration: 0 } : { duration: 1.2, ease: EASE_OUT_EXPO, delay }
      }
    >
      {children}
    </motion.div>
  );
}
