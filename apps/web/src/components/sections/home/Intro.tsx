import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/SectionHeader";

export function Intro() {
  return (
    <section id="intro" className="bg-paper py-24 md:py-36">
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <Eyebrow index="01">Who we are</Eyebrow>
        </div>
        <div className="md:col-span-9">
          <Reveal>
            <h2 className="font-display text-heading font-normal tracking-[-0.025em] text-balance sm:text-[clamp(1.75rem,3.6vw,3.5rem)] sm:leading-[1.08]">
              A student-run community for people who{" "}
              <span className="accent text-iris">notice problems</span> — and
              can&apos;t stop thinking about{" "}
              <span className="accent text-iris">how to solve them.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-8 text-muted sm:grid-cols-2 md:mt-20">
            <Reveal delay={0.05}>
              <p className="leading-relaxed">
                We bring together engineers, designers, storytellers and
                organisers who want to build — ventures, products, communities
                and careers on their own terms.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="leading-relaxed">
                Through workshops, talks, competitions and hands-on programs, we
                make room to try things, learn quickly and try again. No startup
                experience required — just the will to begin.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="mt-12">
            <ButtonLink href="/about" variant="outline">
              Read our story
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
