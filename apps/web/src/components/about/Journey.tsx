"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { pad } from "@/lib/cn";

type Step = { step: string; title: string; body: string };

/**
 * Vertical journey with a progress line that fills as the visitor scrolls.
 * Steps alternate sides on large screens.
 */
export function Journey({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative mt-16 md:mt-24">
      {/* Track + progress */}
      <span aria-hidden className="absolute bottom-0 left-[11px] top-0 w-px bg-paper/15 lg:left-1/2" />
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-lavender lg:left-1/2"
      />

      {steps.map((s, i) => {
        const right = i % 2 === 1;
        return (
          <li key={s.step} className="relative grid pb-16 pl-12 last:pb-0 lg:grid-cols-2 lg:pl-0">
            <span
              aria-hidden
              className="absolute left-0 top-1 grid size-[23px] place-items-center rounded-full border border-lavender bg-ink lg:left-1/2 lg:-translate-x-1/2"
            >
              <span className="size-2 rounded-full bg-lavender" />
            </span>
            <motion.div
              initial={{ opacity: 0, x: right ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
              className={
                right
                  ? "lg:col-start-2 lg:pl-16"
                  : "lg:col-start-1 lg:pr-16 lg:text-right"
              }
            >
              <p className="eyebrow text-lavender">
                {pad(i + 1)} — {s.step}
              </p>
              <h3 className="mt-4 font-display text-4xl font-medium tracking-[-0.04em] md:text-6xl">
                {s.title}
              </h3>
              <p className={`mt-4 max-w-md leading-relaxed text-paper/65 ${right ? "" : "lg:ml-auto"}`}>
                {s.body}
              </p>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
