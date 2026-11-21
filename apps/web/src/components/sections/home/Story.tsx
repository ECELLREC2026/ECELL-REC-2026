import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Edge } from "@/components/ui/Edge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { TextLink } from "@/components/ui/ButtonLink";
import { gallery } from "@/content/gallery";
import { cn } from "@/lib/cn";

/** A tilted photo card with a strip of tape across the top. */
function PhotoCard({ index, className, tilt }: { index: number; className?: string; tilt: string }) {
  const item = gallery[index];
  if (!item) return null;
  return (
    <figure className={cn("relative", tilt, className)}>
      <span aria-hidden className="absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 rotate-[-4deg] bg-sand" />
      <MediaFrame
        image={item.image}
        alt={item.alt}
        tone={item.tone}
        className="aspect-[4/5] rounded-card"
        sizes="(min-width: 1024px) 28vw, 60vw"
      />
    </figure>
  );
}

/**
 * Deep violet band: a collage of session photos beside one big block of
 * condensed copy, then a wave seam into the orchid band.
 */
export function Story() {
  return (
    <section className="on-dark relative overflow-x-clip bg-charcoal text-paper">
      <div className="container-x grid items-center gap-16 py-20 md:py-32 lg:grid-cols-12">
        <div className="relative h-[28rem] sm:h-[34rem] lg:col-span-6 lg:h-[40rem]">
          <Parallax speed={40} className="absolute left-0 top-0 w-[58%]">
            <PhotoCard index={2} tilt="-rotate-6" />
          </Parallax>
          <Parallax speed={-40} className="absolute bottom-0 right-0 w-[52%]">
            <PhotoCard index={1} tilt="rotate-5" />
          </Parallax>
        </div>

        <Reveal className="lg:col-span-6">
          <p className="font-display text-title font-extrabold uppercase text-paper">
            Most members join with a question, not a company
          </p>
          <p className="mt-8 max-w-md text-lead text-ink-soft">
            Bring a problem you&apos;ve noticed, or just curiosity. We&apos;ll
            help with the rest, one session at a time.
          </p>
          <TextLink href="/about" className="mt-6 text-accent">
            About E-Cell REC
          </TextLink>
        </Reveal>
      </div>
      <Edge shape="wave" className="-mb-px text-orchid" />
    </section>
  );
}
