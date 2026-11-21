import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { Tag } from "@/components/ui/Tag";
import { resourceCategories } from "@/content/resources";
import { pad } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Curated startup guides, books, courses, tools and Indian ecosystem programs for student founders.",
};

export default function ResourcesPage() {
  const total = resourceCategories.reduce((n, c) => n + c.resources.length, 0);

  return (
    <>
      <PageHero
        index="06"
        eyebrow="Resources"
        tone="dark"
        titleLines={[
          "Learn it.",
          "Then",
          <span key="b" className="accent text-lavender">build it.</span>,
        ]}
        intro="A curated shelf of guides, books, programs and tools we think every student founder should know about."
        aside={
          <div>
            <p className="eyebrow text-muted-dark">On the shelf</p>
            <p className="mt-2 font-display text-4xl font-semibold tracking-tight">
              {pad(total)} <span className="text-lg font-normal text-muted-dark">resources</span>
            </p>
          </div>
        }
      />

      <div className="bg-paper py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* Category index */}
          <aside className="lg:col-span-3">
            <nav aria-label="Resource categories" className="lg:sticky lg:top-32">
              <p className="eyebrow text-muted">Categories</p>
              <ol className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-ink/10">
                {resourceCategories.map((c, i) => (
                  <li key={c.id} className="lg:border-b lg:border-ink/10">
                    <a
                      href={`#${c.id}`}
                      className="group flex items-center gap-3 rounded-full border border-ink/15 px-4 py-2 text-sm transition-colors hover:bg-ink hover:text-paper lg:rounded-none lg:border-0 lg:px-0 lg:py-4 lg:text-base lg:hover:bg-transparent lg:hover:text-iris"
                    >
                      <span className="font-mono text-xs text-muted group-hover:text-current">{pad(i + 1)}</span>
                      {c.title}
                      <span className="ml-auto hidden font-mono text-xs text-muted lg:inline">{c.resources.length}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <p className="mt-8 hidden text-sm leading-relaxed text-muted lg:block">
                External links open in a new tab. E-Cell REC is not affiliated
                with the organizations listed.
              </p>
            </nav>
          </aside>

          {/* Lists */}
          <div className="space-y-20 lg:col-span-9">
            {resourceCategories.map((c, ci) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-5">
                  <div>
                    <p className="font-mono text-sm text-iris">{pad(ci + 1)}</p>
                    <h2 id={`${c.id}-title`} className="mt-2 font-display text-heading font-medium tracking-[-0.03em] md:text-5xl">
                      {c.title}
                    </h2>
                  </div>
                  <p className="max-w-sm text-muted">{c.description}</p>
                </div>
                <ul>
                  {c.resources.map((r, i) => (
                    <Reveal as="li" key={r.id} delay={i * 0.04}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative grid gap-x-6 gap-y-2 border-b border-ink/10 py-6 transition-colors sm:grid-cols-[1fr_auto] md:grid-cols-[6.5rem_1fr_auto] md:items-center"
                      >
                        <span aria-hidden className="absolute inset-0 -z-0 origin-left scale-x-0 bg-lilac transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                        <span className="relative hidden md:block">
                          <Tag>{r.type}</Tag>
                        </span>
                        <span className="relative md:pl-1">
                          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="font-display text-2xl font-medium tracking-[-0.025em]">{r.title}</span>
                            <span className="text-sm text-muted">{r.source}</span>
                            <Tag className="md:hidden">{r.type}</Tag>
                          </span>
                          <span className="mt-1.5 block max-w-xl leading-relaxed text-muted">{r.description}</span>
                        </span>
                        <span aria-hidden className="relative hidden size-11 place-items-center rounded-full border border-ink/15 transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-iris group-hover:bg-iris group-hover:text-white sm:grid md:mr-3">
                          <ArrowUpRight className="size-5" />
                        </span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </Reveal>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>

      <FinalCta
        title={
          <>
            Know a resource we <span className="accent">missed?</span>
          </>
        }
        body="Send us the books, courses and tools that changed how you think. We'll keep this shelf growing."
      />
    </>
  );
}
