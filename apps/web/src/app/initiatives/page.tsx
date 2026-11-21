import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { initiatives } from "@/content/initiatives";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Initiatives",
  description:
    "Workshops, speaker series, competitions, programs and mentorship run by E-Cell REC — what happens, who they're for and what you leave with.",
};

export default function InitiativesPage() {
  return (
    <>
      <PageHero
        titleLines={[`${initiatives.length} ways to`, "work on an idea."]}
        intro="Each initiative covers a different stage, from finding a problem to pitching a prototype. Here's what happens in each one, who it's for and what you leave with."
      >
        <nav aria-label="Initiatives on this page">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {initiatives.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section aria-label="All initiatives" className="bg-paper pb-16">
        <div className="container-x">
          {initiatives.map((item, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={item.id}
                id={item.id}
                className="grid scroll-mt-24 gap-8 border-t border-ink/15 py-16 md:py-24 lg:grid-cols-12 lg:gap-12"
              >
                <Reveal className={cn("lg:col-span-6", flip && "lg:order-2 lg:col-start-7")}>
                  <MediaFrame
                    image={item.image}
                    alt={item.image?.alt ?? `Placeholder for a photo of ${item.title}`}
                    tone={item.tone}
                    label={`Photo: ${item.title}`}
                    className="aspect-[4/3] rounded-sm"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </Reveal>

                <Reveal delay={0.08} className={cn("lg:col-span-5", flip ? "lg:order-1" : "lg:col-start-8")}>
                  <p className="text-muted">{item.category}</p>
                  <h2 className="mt-2 text-title font-medium tracking-[-0.03em]">{item.title}</h2>
                  <p className="mt-4 text-lead">{item.summary}</p>
                  <dl className="mt-8 space-y-4 border-t border-ink/15 pt-6">
                    <div>
                      <dt className="text-sm font-medium">What happens</dt>
                      <dd className="mt-1 text-muted">{item.whatHappens}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">Who it&apos;s for</dt>
                      <dd className="mt-1 text-muted">{item.forWho}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium">You leave with</dt>
                      <dd className="mt-1 text-muted">{item.outcome}</dd>
                    </div>
                  </dl>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCta
        title="Have an idea for a new initiative?"
        body="If there's a workshop, competition or program you'd like to see at REC, tell us what it is and who it would help."
        buttonLabel="Suggest an initiative"
        subject="Initiative idea for E-Cell REC"
      />
    </>
  );
}
