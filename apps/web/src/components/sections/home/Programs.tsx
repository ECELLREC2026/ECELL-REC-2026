"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { TextLink } from "@/components/ui/ButtonLink";
import { Sticker } from "@/components/ui/Sticker";
import { featuredInitiatives } from "@/content/initiatives";
import { cn } from "@/lib/cn";

const verbs: Record<string, string> = {
  "ideation-labs": "To ideate",
  "founder-talks": "To learn",
  "pitch-arena": "To pitch",
  "startup-bootcamp": "To build",
};
const tones = ["orchid", "periwinkle", "stone", "sand"] as const;

/**
 * Pinned horizontal run (after the "To create / To fix / Protect" sequence
 * on sweet-tape.com): the section sticks while vertical scrolling slides a
 * track of giant verbs sideways, each with a sticker and a program card.
 * The section's height is set from the track width so the run ends exactly
 * at the last card. With reduced motion it's a plain vertical list.
 */
export function Programs() {
  const reduced = useReducedMotion();
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const t = track.current;
    if (!t) return;
    const measure = () => setDistance(Math.max(0, t.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  const items = featuredInitiatives.map((p, i) => ({
    ...p,
    verb: verbs[p.id] ?? p.title,
    tone: tones[i % tones.length]!,
  }));

  if (reduced) {
    return (
      <section aria-labelledby="programs-title" className="bg-paper py-24">
        <div className="container-x">
          <h2 id="programs-title" className="text-title font-extrabold uppercase">What we run</h2>
          <ul className="mt-12 space-y-16">
            {items.map((p) => (
              <li key={p.id}>
                <p aria-hidden className="text-mega font-extrabold uppercase text-ink">{p.verb}</p>
                <h3 className="mt-4 text-heading">{p.title}</h3>
                <p className="mt-2 max-w-md text-ink-soft">{p.summary}</p>
                <TextLink href={`/initiatives#${p.id}`} className="mt-2">More about {p.title}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={outer}
      aria-labelledby="programs-title"
      className="relative bg-paper"
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <h2 id="programs-title" className="container-x absolute inset-x-0 top-24 text-heading uppercase text-ink-soft md:top-28">
          What we run
        </h2>
        <motion.div ref={track} style={{ x }} className="flex w-max items-center gap-[10vw] pl-[max(1rem,4vw)] pr-[12vw]">
          {items.map((p, i) => (
            <article
              key={p.id}
              className="relative flex items-center"
              // Keyboard: focusing a card scrolls the page so the card slides into view.
              onFocusCapture={(e) => {
                const o = outer.current;
                if (!o || !distance) return;
                const left = (e.currentTarget as HTMLElement).offsetLeft;
                const ratio = Math.min(1, Math.max(0, (left - window.innerWidth * 0.1) / distance));
                window.scrollTo({ top: o.offsetTop + ratio * distance });
              }}
            >
              <p aria-hidden className="whitespace-nowrap font-display text-[clamp(7rem,25vw,27rem)] font-extrabold uppercase leading-[0.8] text-ink">
                {p.verb}
              </p>
              <Sticker
                title={p.title.replace(" ", "\n")}
                ring={p.category ?? "E-Cell REC"}
                tone={p.tone}
                spin={i % 2 ? -160 : 160}
                className={cn(
                  "absolute w-[clamp(8rem,15vw,14rem)]",
                  i % 2 ? "-top-[30%] right-[30%]" : "-bottom-[32%] left-[30%]",
                )}
              />
              <div
                className={cn(
                  "relative ml-[3vw] w-[min(20rem,70vw)] rounded-card bg-sand p-6 text-ink",
                  i % 2 ? "translate-y-[45%] -rotate-3" : "-translate-y-[45%] rotate-3",
                )}
              >
                <h3 className="text-heading">{p.title}</h3>
                <p className="mt-2 text-ink-soft">{p.summary}</p>
                <TextLink href={`/initiatives#${p.id}`} className="mt-3">
                  More about {p.title}
                </TextLink>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
