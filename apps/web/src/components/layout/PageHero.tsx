import type { ReactNode } from "react";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { Reveal } from "@/components/motion/Reveal";

type PageHeroProps = {
  /** Each entry is one line of the headline. */
  titleLines: ReactNode[];
  intro?: ReactNode;
  /** Optional content beneath the intro (e.g. jump links). */
  children?: ReactNode;
};

/** Hero for inner pages: a left-aligned headline with an offset intro. */
export function PageHero({ titleLines, intro, children }: PageHeroProps) {
  return (
    <section className="bg-paper">
      <div className="container-x pb-16 pt-32 md:pb-24 md:pt-48">
        <h1 className="text-display font-medium tracking-[-0.04em]">
          <SplitHeadline lines={titleLines} />
        </h1>
        {(intro || children) && (
          <Reveal delay={0.2} className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12">
            <div className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
              {intro && <p className="text-lead text-ink/80">{intro}</p>}
              {children && <div className="mt-8">{children}</div>}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
