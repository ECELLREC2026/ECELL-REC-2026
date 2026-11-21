import type { Metadata } from "next";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { faqCategories } from "@/content/faqs";
import { mailto } from "@/content/site";
import { pad } from "@/lib/cn";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about E-Cell REC, membership, events and getting started with entrepreneurship.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        index="07"
        eyebrow="FAQs"
        tone="light"
        titleLines={["Questions,", <span key="a" className="accent text-iris">answered.</span>]}
        intro="Everything you might want to know about E-Cell REC, joining the team, our events and taking your first step as a builder."
        aside={
          <nav aria-label="FAQ topics">
            <ul className="flex flex-wrap gap-2">
              {faqCategories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-flex rounded-full border border-ink/15 px-3.5 py-1.5 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <div className="bg-paper pb-24 md:pb-32">
        <div className="container-x grid gap-16 border-t border-ink/10 pt-16 lg:grid-cols-12 lg:pt-24">
          <div className="space-y-20 lg:col-span-8">
            {faqCategories.map((c, i) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28">
                <Reveal>
                  <p className="font-mono text-sm text-iris">{pad(i + 1)}</p>
                  <h2 id={`${c.id}-title`} className="mb-8 mt-2 font-display text-heading font-medium tracking-[-0.03em] md:text-5xl">
                    {c.title}
                  </h2>
                </Reveal>
                <FaqAccordion faqs={c.faqs} idPrefix={c.id} />
              </section>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="dark-surface relative overflow-hidden rounded-sm bg-ink p-8 text-paper lg:sticky lg:top-32 md:p-10">
              <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-iris/40 blur-[70px]" />
              <p className="eyebrow relative text-lavender">Still curious?</p>
              <p className="relative mt-6 font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em]">
                Ask us <span className="accent text-lavender">anything.</span>
              </p>
              <p className="relative mt-4 leading-relaxed text-paper/70">
                Didn&apos;t find your answer? Drop us a line — a real person from
                the team will get back to you.
              </p>
              <div className="relative mt-8 flex flex-wrap gap-3">
                <ButtonLink href={mailto("Question for E-Cell REC")} variant="light">
                  Email us
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline-light">
                  Contact page
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
