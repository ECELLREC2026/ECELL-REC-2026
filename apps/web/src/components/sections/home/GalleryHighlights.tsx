import Link from "next/link";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { gallery } from "@/content/gallery";
import { cn } from "@/lib/cn";

/** Asymmetric collage: one tall frame, two small, one wide. */
const layout = [
  "col-span-2 aspect-[4/3] md:col-span-6 md:row-span-2 md:aspect-auto",
  "aspect-square md:col-span-3 md:aspect-auto",
  "aspect-square md:col-span-3 md:aspect-auto md:translate-y-10",
  "col-span-2 aspect-[16/9] md:col-span-6 md:aspect-auto",
];

export function GalleryHighlights() {
  const items = gallery.slice(0, layout.length);

  return (
    <section className="overflow-hidden bg-paper py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          index="04"
          eyebrow="Gallery"
          title={
            <>
              Moments from the <span className="accent text-iris">build.</span>
            </>
          }
          description="Late-night sprints, packed rooms and first pitches. Official photographs are on their way."
          action={
            <ButtonLink href="/gallery" variant="outline">
              Open the gallery
            </ButtonLink>
          }
        />

        <div className="mt-16 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(0,17rem))] md:gap-4 lg:grid-rows-[repeat(2,minmax(0,20rem))]">
          {items.map((item, i) => (
            <ImageReveal key={item.id} delay={i * 0.08} className={cn("relative", layout[i])}>
              <Link
                href="/gallery"
                className="group absolute inset-0 block overflow-hidden rounded-sm"
                aria-label={`${item.title} — view in gallery`}
              >
                <MediaFrame
                  image={item.image}
                  alt={item.alt}
                  tone={item.tone}
                  seed={i}
                  zoomOnHover
                  label={item.category}
                  className="absolute inset-0"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-ink/80 px-4 py-3 text-sm text-paper backdrop-blur transition-transform duration-500 ease-out-expo group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  {item.title}
                  <span className="eyebrow text-lavender">View</span>
                </span>
              </Link>
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
