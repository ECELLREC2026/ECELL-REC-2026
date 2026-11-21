import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FundingGuide } from "@/components/resources/FundingGuide";
import { FinalCta } from "@/components/sections/FinalCta";
import { resourceCategories } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Startup guides, books, Indian ecosystem programs and tools we recommend to student founders.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        titleLines={["Where to learn", "the basics."]}
        intro="Notes on startup funding from a recent session on campus, plus guides, books, government programs and tools we recommend. External links go to sites E-Cell REC isn't affiliated with."
      >
        <nav aria-label="Resource categories">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href="#funding-essentials" className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                Funding essentials
              </a>
            </li>
            {resourceCategories.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="bg-paper pb-24 md:pb-32">
        <div className="container-x space-y-24">
          <FundingGuide />
          {resourceCategories.map((c) => (
            <section
              key={c.id}
              id={c.id}
              aria-labelledby={`${c.id}-title`}
              className="grid scroll-mt-24 gap-8 border-t border-ink pt-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <h2 id={`${c.id}-title`} className="text-heading font-medium tracking-[-0.02em]">
                  {c.title}
                </h2>
                <p className="mt-2 max-w-xs text-muted">{c.description}</p>
              </div>
              <ul className="lg:col-span-8">
                {c.resources.map((r) => (
                  <li key={r.id} className="border-b border-ink/15 first:pt-0 last:border-b-0">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:gap-x-8"
                    >
                      <span>
                        <span className="flex flex-wrap items-baseline gap-x-3">
                          <span className="font-display text-xl font-medium group-hover:text-iris">
                            {r.title}
                          </span>
                          <span className="text-sm text-muted">
                            {r.source} · {r.type}
                          </span>
                        </span>
                        <span className="mt-1 block max-w-xl text-muted">{r.description}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="hidden size-5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-iris sm:block"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <FinalCta
        title="Know a resource we should add?"
        body="Send us the books, courses or tools that helped you. We review suggestions and add the useful ones."
        buttonLabel="Suggest a resource"
        subject="Resource suggestion for E-Cell REC"
      />
    </>
  );
}
