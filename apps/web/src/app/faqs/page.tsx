import type { Metadata } from "next";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { PageHero } from "@/components/layout/PageHero";
import { TextLink } from "@/components/ui/ButtonLink";
import { faqCategories } from "@/content/faqs";
import { mailto } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers about E-Cell REC, membership, events and getting started with entrepreneurship.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        titleLines={["Frequently asked", "questions."]}
        intro="About E-Cell REC, joining the team, attending events and taking a first step with an idea."
      >
        <nav aria-label="FAQ topics">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {faqCategories.map((c) => (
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
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-8">
            {faqCategories.map((c) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-24">
                <h2 id={`${c.id}-title`} className="mb-6 text-heading font-medium tracking-[-0.02em]">
                  {c.title}
                </h2>
                <FaqAccordion faqs={c.faqs} idPrefix={c.id} />
              </section>
            ))}
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="border-t-2 border-ink pt-6 lg:sticky lg:top-32">
              <h2 className="text-xl font-medium">Didn&apos;t find your answer?</h2>
              <p className="mt-2 text-muted">
                Email us your question. Someone from the team will reply.
              </p>
              <TextLink href={mailto("Question for E-Cell REC")} className="mt-4">
                Email a question
              </TextLink>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
