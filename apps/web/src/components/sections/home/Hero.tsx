import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { Parallax } from "@/components/motion/Parallax";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Edge } from "@/components/ui/Edge";
import { Sticker } from "@/components/ui/Sticker";
import { site } from "@/content/site";

/**
 * Full-height grey-lilac opener: giant condensed capitals, stickers drifting
 * at different depths, and an arched seam into the near-black story band.
 */
export function Hero() {
  return (
    <section className="relative overflow-x-clip bg-paper">
      <div className="container-x relative flex min-h-[100svh] flex-col justify-center pb-16 pt-48 sm:pt-28 md:pt-32">
        <p className="text-lead text-ink-soft">Entrepreneurship Cell · {site.institution}</p>
        <h1 className="mt-4 text-giant font-extrabold uppercase text-ink">
          <SplitHeadline lines={["Ideas into", "ventures"]} />
        </h1>

        {/* No fade: this is the first text people read, so it shows before JavaScript loads. */}
        <div className="mt-10 flex flex-col items-start gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lead text-ink-soft">
            Workshops, founder talks, pitch nights and mentorship for REC
            students of every branch and year.
          </p>
          <ButtonLink href={site.joinHref}>Join E-Cell REC</ButtonLink>
        </div>

        {/* Stickers sit at different parallax depths. */}
        <Parallax speed={120} className="pointer-events-none absolute right-[4%] top-30 w-26 sm:top-[16%] sm:w-[clamp(7rem,16vw,14rem)] md:right-[8%]">
          <div className="pointer-events-auto">
            <Sticker title={"Est.\nREC"} ring="E-Cell REC · Visakhapatnam" tone="orchid" spin={140} />
          </div>
        </Parallax>
        <Parallax speed={60} className="pointer-events-none absolute bottom-[8%] right-[34%] hidden w-[clamp(6rem,11vw,10rem)] lg:block">
          <div className="pointer-events-auto">
            <Sticker title={"Every\nbranch"} ring="Every year · No experience needed" tone="periwinkle" spin={-120} />
          </div>
        </Parallax>
      </div>
      <Edge shape="arch" className="-mb-px text-charcoal" />
    </section>
  );
}
