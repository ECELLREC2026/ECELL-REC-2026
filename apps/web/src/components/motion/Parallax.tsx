"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Light damping on scroll-linked values: smooth, but never floaty. */
const DAMP = { stiffness: 220, damping: 40, mass: 0.4 };

/**
 * Moves its children at a different speed from the page as it scrolls
 * through the viewport. `speed` is the travel in px either side of rest:
 * positive drifts up (feels nearer), negative drifts down (feels further).
 * It only uses transform, so it never shifts layout. Off with reduced motion.
 */
export function Parallax({
  children,
  speed = 40,
  className,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [speed, -speed]), DAMP);

  return (
    <motion.div ref={ref} className={className} style={reduced ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/**
 * Image parallax: the picture is 14% taller than its frame and slides
 * inside it as the frame crosses the viewport, so the photo appears to sit
 * behind the page. Fills its (positioned, overflow-hidden) parent.
 */
export function ParallaxFill({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shift = useSpring(useTransform(scrollYProgress, [0, 1], [-6, 6]), DAMP);
  const y = useTransform(shift, (v) => `${v}%`);

  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div className="absolute inset-0" style={reduced ? undefined : { y, scale: 1.14 }}>
        {children}
      </motion.div>
    </div>
  );
}
