import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { initiatives } from "@/content/initiatives";
import { mailto } from "@/content/site";
import { cn, pad } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Initiatives",
  description:
    "Workshops, speaker series, competitions, programs and mentorship from E-Cell REC.",
};

export default function InitiativesPage() {
  const categories = Array.from(new Set(initiatives.map((i) => i.category)));

  return (
    <>
      <PageHero
        index="03"
        eyebrow="Initiatives"
        tone="light"
        titleLines={[
          "Programs",
          "for the",
          <span key="r" className="accent text-iris">restless.</span>,
        ]}
        intro="Every initiative is built around one idea: you learn to build by building. Pick a starting point — or try them all."
        aside={
          <nav aria-label="Initiatives on this page">
            <ul className="flex flex-wrap gap-2">
              {initiatives.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex rounded-full border border-ink/15 px-3.5 py-1.5 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section aria-label="All initiatives" className="bg-paper pb-12">
        <div className="container-x">
          <p className="eyebrow border-y border-ink/10 py-4 text-muted">
            {pad(initiatives.length)} initiatives · {categories.join(" · ")}
          </p>

          {initiatives.map((item, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={item.id}
                id={item.id}
                className="group grid scroll-mt-28 items-center gap-10 border-b border-ink/10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16"
              >
                <ImageReveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
                  <MediaFrame
                    image={item.image}
                    alt={item.image?.alt ?? `Placeholder artwork for ${item.title}`}
                    tone={item.tone}
                    seed={i}
                    zoomOnHover
                    label={item.category}
                    className="aspect-[4/3] rounded-sm md:aspect-[16/10]"
                    sizes="(min-width: 1024px) 58vw, 100vw"
                  />
                </ImageReveal>

                <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
                  <Reveal>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-muted">{pad(i + 1)}</span>
                      <span aria-hidden className="h-px w-10 bg-ink/20" />
                      <Tag>{item.category}</Tag>
                    </div>
                    <h2 className="mt-6 font-display text-title font-medium tracking-[-0.04em]">
                      {item.title}
                    </h2>
                    <p className="accent mt-4 text-2xl text-iris">{item.summary}</p>
                    <p className="mt-5 text-lg leading-relaxed text-muted">{item.description}</p>
                    <ul className="mt-8 flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <li key={h} className="rounded-full bg-lilac px-3.5 py-1.5 text-sm text-plum">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Propose an initiative */}
      <section className="dark-surface bg-ink py-20 text-paper md:py-28">
        <div className="container-x grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow text-muted-dark">Have an idea for one?</p>
            <h2 className="mt-6 font-display text-title font-medium tracking-[-0.04em]">
              The best initiatives start as a <span className="accent text-lavender">student&apos;s suggestion.</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <ButtonLink href={mailto("Initiative idea for E-Cell REC")} variant="light" size="lg">
              Pitch us an initiative
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
