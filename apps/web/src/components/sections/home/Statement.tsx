import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";

/**
 * The site's one bright moment: a full-bleed purple section carrying the
 * single most important message. Purple is not used at this scale elsewhere.
 */
export function Statement() {
  return (
    <section className="on-dark bg-iris text-white">
      <div className="container-x py-24 md:py-40">
        <Reveal>
          <p className="max-w-[15ch] font-display text-mega font-medium tracking-[-0.045em]">
            No startup experience required.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12">
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7 lg:col-span-4 lg:col-start-9">
            <p className="text-lead">
              Most members join with a question, not a company. Bring a problem
              you want to solve — or just curiosity — and we&apos;ll help with
              the rest.
            </p>
            <TextLink href="/faqs" className="mt-6">
              Read the FAQs
            </TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
