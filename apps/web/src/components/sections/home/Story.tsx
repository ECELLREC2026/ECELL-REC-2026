import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Edge } from "@/components/ui/Edge";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { TextLink } from "@/components/ui/ButtonLink";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/cn";

/** Cropped to 4:5 around the people, to suit the cards. */
const photos = {
  group: {
    src: "/images/events/ideathon-5/group-photo.jpg",
    alt: "Ideathon 5.0 participants and organisers gathered around a table in front of the event poster on screen",
  },
  pitch: {
    src: "/images/events/ideathon-5/team-pitch.jpg",
    alt: "A student team presents its idea on screen while two people listen from the table at Ideathon 5.0",
  },
} satisfies Record<string, ImageAsset>;

/** A tilted photo card with a strip of tape across the top. */
function PhotoCard({ image, className, tilt }: { image: ImageAsset; className?: string; tilt: string }) {
  return (
    <figure className={cn("relative", tilt, className)}>
      <span aria-hidden className="absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 rotate-[-4deg] bg-sand" />
      <MediaFrame
        image={image}
        alt={image.alt}
        className="aspect-[4/5] rounded-card"
        sizes="(min-width: 1024px) 28vw, 60vw"
      />
    </figure>
  );
}

/**
 * Near-black band: a collage of Ideathon photos beside one big block of
 * condensed copy, then a wave seam into the orchid band.
 */
export function Story() {
  return (
    <section className="on-dark relative overflow-x-clip bg-charcoal text-paper">
      <div className="container-x grid items-center gap-16 py-20 md:py-32 lg:grid-cols-12">
        <div className="relative h-[min(28rem,112vw)] sm:h-[34rem] lg:col-span-6 lg:h-[40rem]">
          <Parallax speed={40} className="absolute left-0 top-0 w-[58%]">
            <PhotoCard image={photos.group} tilt="-rotate-6" />
          </Parallax>
          <Parallax speed={-40} className="absolute bottom-0 right-0 w-[52%]">
            <PhotoCard image={photos.pitch} tilt="rotate-5" />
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
