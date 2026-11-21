import type { Metadata } from "next";
import Image from "next/image";
import { Journey } from "@/components/about/Journey";
import { TextLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { journey, meaning, mission, objectives, story, values, vision } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, vision and mission of E-Cell REC — the Entrepreneurship Cell of Raghu Engineering College.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        titleLines={["A student-run cell", "for people who", "want to build."]}
        intro="E-Cell REC is the Entrepreneurship Cell of Raghu Engineering College. We organise the workshops, talks, competitions and mentorship that help students test ideas and start ventures."
      />

      {/* Story */}
      <section className="border-t border-ink/10 bg-paper py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 className="text-heading font-medium tracking-[-0.02em] lg:col-span-3">Why we exist</h2>
          <div className="lg:col-span-7 lg:col-start-5">
            <Reveal>
              <p className="text-heading font-normal tracking-[-0.02em]">{story.lead}</p>
            </Reveal>
            <div className="mt-8 space-y-6 text-lg text-muted">
              {story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-2 md:gap-12">
          <Reveal>
            <h2 className="text-sm font-sans font-medium text-muted">Vision</h2>
            <p className="mt-4 text-heading font-medium tracking-[-0.02em]">{vision}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-sm font-sans font-medium text-muted">Mission</h2>
            <p className="mt-4 text-heading font-medium tracking-[-0.02em]">{mission}</p>
          </Reveal>
        </div>
      </section>

      {/* Institution */}
      <section aria-labelledby="institution-title" className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="institution-title" className="text-heading font-medium tracking-[-0.02em]">
              Part of Raghu Engineering College
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted">
              E-Cell REC is a student body of Raghu Engineering College
              (Autonomous), Visakhapatnam. Recent entrepreneurship events on
              campus, including the Eureka! pitching competition and the
              Funding Essentials session, were organised by the college&apos;s
              Institution&apos;s Innovation Council (IIC).
            </p>
            <TextLink href="/events" className="mt-6">
              See recent events
            </TextLink>
          </div>
          <ul className="flex flex-wrap items-center gap-12 lg:col-span-5 lg:col-start-8">
            {site.institutionLogos.map((logo) => (
              <li key={logo.src}>
                <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-16 w-auto" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What entrepreneurship means */}
      <section className="border-t border-ink/10 bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeader title="What entrepreneurship means to us" />
          <p className="mt-8 max-w-3xl text-lead text-ink/80">{meaning.statement}</p>
          <dl className="mt-16 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-3 md:gap-8">
            {meaning.pillars.map((p) => (
              <Reveal key={p.title}>
                <dt className="font-display text-2xl font-medium tracking-[-0.02em]">{p.title}</dt>
                <dd className="mt-2 text-muted">{p.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Objectives + values */}
      <section className="border-t border-ink/10 bg-paper py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-title font-medium tracking-[-0.03em]">Objectives</h2>
            <ol className="mt-12">
              {objectives.map((o, i) => (
                <li key={o} className="grid grid-cols-[3rem_1fr] border-t border-ink/15 py-4 text-lg">
                  <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {o}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-title font-medium tracking-[-0.03em]">Values</h2>
            <dl className="mt-12">
              {values.map((v) => (
                <div key={v.title} className="border-t border-ink/15 py-4">
                  <dt className="font-medium">{v.title}</dt>
                  <dd className="text-muted">{v.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="on-dark bg-ink py-24 text-paper md:py-32">
        <div className="container-x">
          <SectionHeader
            tone="dark"
            title="How students progress through E-Cell"
            description="Five stages most members move through, at their own pace."
          />
          <Journey steps={journey} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
