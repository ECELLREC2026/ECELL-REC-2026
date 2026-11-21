import { ArrowDown } from "lucide-react";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Marquee } from "@/components/ui/Marquee";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="dark-surface relative isolate overflow-hidden bg-ink text-paper">
      {/* Atmosphere */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-[15%] top-[5%] -z-10 aspect-square w-[70vw] max-w-[820px] rounded-full bg-iris/45 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-40 left-[10%] -z-10 aspect-square w-[40vw] max-w-[480px] rounded-full bg-lavender/15 blur-[120px]" />

      <div className="container-x relative pb-14 pt-32 md:pb-20 md:pt-40">
        <Reveal y={12}>
          <div className="eyebrow flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-dark">
            <span className="flex items-center gap-3">
              <span aria-hidden className="inline-block size-1.5 animate-pulse-dot rounded-full bg-lavender" />
              Entrepreneurship Cell
            </span>
            <span>{site.institution}</span>
          </div>
        </Reveal>

        <h1 className="mt-10 font-display text-mega font-semibold tracking-[-0.06em] md:mt-12">
          <SplitHeadline
            lines={[
              <>Builders</>,
              <span key="w" className="accent block pl-[0.5em] text-lavender sm:pl-[1.4em]">
                wanted.
              </span>,
            ]}
          />
        </h1>

        <div className="mt-12 grid items-end gap-10 md:mt-16 md:grid-cols-12">
          <Reveal delay={0.45} className="md:col-span-6 lg:col-span-5">
            <p className="text-lead text-paper/75">
              E-Cell REC is the entrepreneurship cell of {site.institution} — a
              movement of students who&apos;d rather{" "}
              <span className="text-paper">build the future</span> than wait for it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={site.joinHref} variant="light" size="lg">
                Join the movement
              </ButtonLink>
              <ButtonLink href="/initiatives" variant="outline-light" size="lg">
                Explore initiatives
              </ButtonLink>
            </div>
          </Reveal>

          <div className="hidden md:col-span-6 md:flex md:items-end md:justify-end lg:col-span-7">
            <a href="#intro" className="eyebrow mr-auto flex items-center gap-2 text-muted-dark transition-colors hover:text-paper lg:ml-[20%]">
              <ArrowDown aria-hidden className="size-4" />
              Scroll
            </a>
            <RotatingBadge
              href={site.joinHref}
              label="Join E-Cell REC"
              text="Join the movement ✦ E-Cell REC ✦"
              className="text-paper/80"
            />
          </div>
        </div>
      </div>

      <Marquee
        items={["Ideate", "Validate", "Build", "Pitch", "Launch", "Repeat"]}
        className="border-y border-ink bg-lavender py-4 text-ink md:py-5"
        itemClassName="font-display text-3xl font-medium tracking-[-0.03em] md:text-5xl"
      />
    </section>
  );
}
