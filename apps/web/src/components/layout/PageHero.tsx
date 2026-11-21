import type { ReactNode } from "react";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  index: string;
  eyebrow: string;
  /** Each entry is one line of the headline. */
  titleLines: ReactNode[];
  intro?: ReactNode;
  tone?: "light" | "dark";
  /** Optional content shown opposite the intro (stats, chips, a badge…). */
  aside?: ReactNode;
};

/**
 * Hero for inner pages. Keep `tone` in sync with `heroTone` in
 * `content/navigation.ts` so the header contrasts correctly.
 */
export function PageHero({
  index,
  eyebrow,
  titleLines,
  intro,
  tone = "light",
  aside,
}: PageHeroProps) {
  const dark = tone === "dark";
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        dark ? "dark-surface bg-ink text-paper" : "bg-paper text-ink",
      )}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]",
          dark ? "bg-grid" : "bg-grid-light",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute -right-40 -top-40 -z-10 size-[40rem] rounded-full blur-[130px]",
          dark ? "bg-iris/35" : "bg-lavender/60",
        )}
      />

      <div className="container-x pb-16 pt-32 md:pb-24 md:pt-44">
        <div className="flex items-center justify-between gap-4">
          <Eyebrow index={index} tone={tone}>
            {eyebrow}
          </Eyebrow>
          <p className={cn("eyebrow hidden sm:block", dark ? "text-muted-dark" : "text-muted")}>
            E-Cell REC
          </p>
        </div>

        <h1 className="mt-10 font-display text-display font-medium tracking-[-0.045em] md:mt-14">
          <SplitHeadline lines={titleLines} />
        </h1>

        {(intro || aside) && (
          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">{aside}</div>
            {intro && (
              <Reveal delay={0.35} className="md:col-span-6 md:col-start-7">
                <p className={cn("text-lead", dark ? "text-paper/75" : "text-ink/75")}>{intro}</p>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
