import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Journey } from "@/components/about/Journey";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { journey, meaning, mission, objectives, story, values, vision } from "@/content/about";
import { pad } from "@/lib/cn";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, vision and mission of E-Cell REC — the Entrepreneurship Cell of Raghu Engineering College.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="About"
        tone="light"
        titleLines={[
          "Built by",
          <span key="s" className="accent text-iris">students,</span>,
          "for builders.",
        ]}
        intro="We're the Entrepreneurship Cell of Raghu Engineering College — a community that turns curiosity into action and ideas into ventures."
      />

      {/* Story */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <Eyebrow index="02">Our story</Eyebrow>
              <p className="accent mt-6 text-5xl leading-none text-iris md:text-7xl">Why we exist</p>
            </div>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <p className="font-display text-heading font-normal tracking-[-0.025em] sm:text-[clamp(1.75rem,3.2vw,3rem)] sm:leading-[1.1]">
                {story.lead}
              </p>
            </Reveal>
            <div className="mt-12 space-y-6 text-lg leading-relaxed text-muted">
              {story.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & mission — split panels */}
      <section className="grid md:grid-cols-2">
        <div className="dark-surface relative overflow-hidden bg-ink px-4 py-20 text-paper sm:px-8 md:px-12 md:py-28 lg:px-16">
          <div aria-hidden className="absolute -left-20 -top-20 size-80 rounded-full bg-iris/30 blur-[100px]" />
          <div className="relative">
            <p className="eyebrow text-lavender">(03) Vision</p>
            <Reveal>
              <h2 className="mt-8 font-display text-heading font-medium tracking-[-0.03em] md:text-[clamp(1.75rem,2.8vw,2.75rem)]">
                {vision}
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="dark-surface relative overflow-hidden bg-iris px-4 py-20 text-white sm:px-8 md:px-12 md:py-28 lg:px-16">
          <div aria-hidden className="absolute -bottom-24 -right-24 size-80 rounded-full border border-white/25" />
          <div className="relative">
            <p className="eyebrow text-white/80">(04) Mission</p>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-heading font-medium tracking-[-0.03em] md:text-[clamp(1.75rem,2.8vw,2.75rem)]">
                {mission}
              </h2>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Meaning */}
      <section className="bg-paper py-24 md:py-36">
        <div className="container-x">
          <Eyebrow index="05">What entrepreneurship means to us</Eyebrow>
          <Reveal>
            <blockquote className="mt-10 max-w-5xl font-display text-title font-medium tracking-[-0.04em] text-balance">
              <span className="accent text-iris">“</span>
              {meaning.statement}
              <span className="accent text-iris">”</span>
            </blockquote>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:mt-24 md:grid-cols-3">
            {meaning.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="bg-paper p-8 md:p-10">
                <p className="font-mono text-sm text-iris">It&apos;s {pad(i + 1)}</p>
                <h3 className="mt-12 font-display text-3xl font-medium tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            index="06"
            eyebrow="Values"
            title={
              <>
                What we <span className="accent text-iris">stand</span> for.
              </>
            }
            description="Six principles that shape how we run events, work together and show up for each other."
          />
          <ul className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={(i % 3) * 0.06}
                className="group relative border-t border-ink/15 py-10 pr-8"
              >
                <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-iris transition-all duration-700 ease-out-expo group-hover:w-full" />
                <span className="font-mono text-sm text-muted">{pad(i + 1)}</span>
                <h3 className="mt-6 font-display text-[1.75rem] font-medium tracking-[-0.03em] transition-colors group-hover:text-iris">
                  {v.title}
                </h3>
                <p className="mt-2 max-w-xs leading-relaxed text-muted">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Objectives */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-32">
              <Eyebrow index="07">Objectives</Eyebrow>
              <h2 className="mt-6 font-display text-title font-medium tracking-[-0.035em]">
                What we set out <span className="accent text-iris">to do.</span>
              </h2>
            </div>
          </div>
          <ol className="md:col-span-7">
            {objectives.map((o, i) => (
              <Reveal as="li" key={o} delay={i * 0.05} className="flex gap-5 border-b border-ink/10 py-6 first:pt-0">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lilac text-iris">
                  <Check aria-hidden className="size-4" strokeWidth={2.5} />
                </span>
                <p className="pt-1 text-lg leading-relaxed">{o}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Journey */}
      <section className="dark-surface relative overflow-hidden bg-ink py-24 text-paper md:py-36">
        <div aria-hidden className="pointer-events-none absolute right-0 top-1/4 size-[36rem] rounded-full bg-iris/20 blur-[140px]" />
        <div className="container-x relative">
          <SectionHeader
            tone="dark"
            index="08"
            eyebrow="The builder's journey"
            title={
              <>
                From curious to <span className="accent text-lavender">founder.</span>
              </>
            }
            description="The path E-Cell REC helps students travel — at their own pace, in their own way."
          />
          <Journey steps={journey} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
