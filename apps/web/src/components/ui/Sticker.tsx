"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useId, useRef } from "react";
import { cn } from "@/lib/cn";

type Tone = "orchid" | "periwinkle" | "stone" | "ink" | "sand";

const fills: Record<Tone, { disc: string; text: string }> = {
  orchid: { disc: "fill-orchid", text: "fill-ink" },
  periwinkle: { disc: "fill-periwinkle", text: "fill-ink" },
  stone: { disc: "fill-stone", text: "fill-ink" },
  sand: { disc: "fill-sand", text: "fill-ink" },
  ink: { disc: "fill-ink", text: "fill-paper" },
};

/**
 * A round sticker, like a label on a roll of tape: a cream rim, a coloured
 * disc, a small line of text running around the edge and a short title in
 * the middle. It turns slowly as the page scrolls and gives a springy spin
 * on hover. With `href` it becomes a link (the whole disc is the target).
 */
export function Sticker({
  title,
  ring,
  tone = "orchid",
  href,
  className,
  spin = 90,
  ariaLabel,
}: {
  /** One or two short words for the centre. Use "\n" to break. */
  title: string;
  /** Text around the edge; repeated to fill the circle. */
  ring: string;
  tone?: Tone;
  href?: string;
  className?: string;
  /** Degrees turned while the sticker crosses the viewport. */
  spin?: number;
  ariaLabel?: string;
}) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useSpring(useTransform(scrollYProgress, [0, 1], [-spin / 2, spin / 2]), {
    stiffness: 120,
    damping: 30,
  });
  const f = fills[tone];
  const lines = title.split("\n");
  const ringText = `${ring} • `.repeat(3);

  const face = (
    <motion.div style={reduced ? undefined : { rotate }} className="size-full">
      <motion.div
        whileHover={reduced ? undefined : { rotate: 24, scale: 1.06 }}
        transition={{ type: "spring", stiffness: 320, damping: 12 }}
        className="size-full"
      >
      <svg aria-hidden viewBox="0 0 200 200" className="size-full drop-shadow-[0_10px_0_var(--color-ink)]">
        <defs>
          <path id={`${id}-ring`} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="98" className="fill-sand" />
        <circle cx="100" cy="100" r="90" className={f.disc} />
        <circle cx="100" cy="100" r="62" className="fill-none stroke-ink" strokeWidth="2" />
        <text className={cn(f.text, "font-sans")} fontSize="11.5" fontWeight="700" letterSpacing="2">
          <textPath href={`#${id}-ring`} textLength="460">
            {ringText.toUpperCase()}
          </textPath>
        </text>
        <text
          x="100"
          y={100 - (lines.length - 1) * 17}
          textAnchor="middle"
          dominantBaseline="central"
          className={cn(f.text, "font-display")}
          fontSize="38"
          fontWeight="800"
        >
          {lines.map((l, i) => (
            <tspan key={l} x="100" dy={i === 0 ? 0 : 34}>
              {l.toUpperCase()}
            </tspan>
          ))}
        </text>
      </svg>
      </motion.div>
    </motion.div>
  );

  return (
    <div ref={ref} className={cn("aspect-square", className)}>
      {href ? (
        <Link href={href} aria-label={ariaLabel ?? title.replace("\n", " ")} className="block size-full rounded-full transition-transform duration-200 ease-spring active:scale-[0.96]">
          {face}
        </Link>
      ) : (
        <div aria-hidden className="size-full">
          {face}
        </div>
      )}
    </div>
  );
}
