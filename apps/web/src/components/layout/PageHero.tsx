import type { ReactNode } from "react";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { Parallax } from "@/components/motion/Parallax";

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
        <Parallax speed={-20} className="max-md:transform-none!">
          <h1 className="text-display font-extrabold uppercase">
            <SplitHeadline lines={titleLines} />
          </h1>
        </Parallax>
        {(intro || children) && (
          // No fade: this text shows before JavaScript loads.
          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12">
            <div className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
              {intro && <p className="text-lead text-ink-soft">{intro}</p>}
              {children && <div className="mt-8">{children}</div>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
