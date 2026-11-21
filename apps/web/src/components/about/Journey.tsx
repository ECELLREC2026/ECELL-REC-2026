"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";

type Step = { step: string; title: string; body: string };

/**
 * The journey, in order. A thin line beside the steps fills as the visitor
 * scrolls, showing progress through the sequence.
 */
export function Journey({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative mt-16 md:mt-24">
      <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent"
      />
      {steps.map((s) => (
        <Reveal
          as="li"
          key={s.step}
          className="grid gap-4 pb-16 pl-8 last:pb-0 md:grid-cols-12 md:gap-8 md:pl-12"
        >
          <p className="font-display text-xl text-accent md:col-span-2">{s.step}</p>
          <h3 className="text-heading font-medium md:col-span-4">{s.title}</h3>
          <p className="max-w-md text-muted md:col-span-5 md:col-start-8">{s.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}
