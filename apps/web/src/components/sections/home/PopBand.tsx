import { Reveal } from "@/components/motion/Reveal";
import { WaveMarquee } from "@/components/motion/WaveMarquee";
import { Edge } from "@/components/ui/Edge";
import { TextLink } from "@/components/ui/ButtonLink";

/** Orchid band: a line of capitals riding a wave as the page scrolls. */
export function PopBand() {
  return (
    <section className="relative overflow-x-clip bg-orchid text-ink">
      <WaveMarquee text="No startup experience required" className="pt-8" />
      <div className="container-x pb-16 md:pb-24">
        <Reveal className="max-w-xl">
          <p className="text-lead text-ink">
            Every branch, every year. Most of our members started with nothing
            more than a question.
          </p>
          <TextLink href="/faqs" className="mt-4">
            Read the FAQs
          </TextLink>
        </Reveal>
      </div>
      <Edge shape="dip" className="-mb-px text-paper" />
    </section>
  );
}
