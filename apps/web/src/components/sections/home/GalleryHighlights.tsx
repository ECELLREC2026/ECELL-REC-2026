import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { gallery } from "@/content/gallery";
import { cn } from "@/lib/cn";

/** An asymmetric photo composition: one large frame, two smaller ones. */
const layout = [
  "col-span-2 aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto",
  "aspect-square md:col-span-5 md:aspect-auto",
  "aspect-square md:col-span-4 md:aspect-auto",
];

export function GalleryHighlights() {
  const items = ["ideathon-group", "symposium-welcome", "team-group-photo"].flatMap((id) => gallery.filter((g) => g.id === id));
  if (items.length === 0) return null;

  return (
    <section className="bg-paper py-16 md:py-32">
      <div className="container-x">
        <SectionHeader
          title="From recent events"
          description="Ideathon 5.0, an entrepreneurship symposium and the wider team."
          action={<TextLink href="/gallery">Open the gallery</TextLink>}
        />

        <div className="mt-10 md:mt-16 grid grid-cols-2 gap-4 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(0,18rem))] lg:grid-rows-[repeat(2,minmax(0,20rem))]">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06} className={cn("relative", layout[i])}>
              <MediaFrame
                image={item.image}
                alt={item.alt}
                tone={item.tone}
                className="size-full rounded-sm"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
