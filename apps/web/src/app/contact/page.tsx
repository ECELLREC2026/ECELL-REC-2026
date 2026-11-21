import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { mailto, site } from "@/content/site";
import { pad } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with E-Cell REC — join the team, collaborate, mentor or ask a question.",
};

const waysToJoin = [
  {
    title: "Become a member",
    body: "Join the team behind E-Cell REC and help run events, design, outreach and more.",
    subject: "I'd like to join E-Cell REC",
    cta: "Express interest",
  },
  {
    title: "Volunteer at events",
    body: "Lend a hand at a workshop or competition and see how events come together.",
    subject: "Volunteering at E-Cell REC events",
    cta: "Volunteer",
  },
  {
    title: "Mentor or speak",
    body: "Founders, alumni and professionals — share what you've learned with students.",
    subject: "Mentoring / speaking at E-Cell REC",
    cta: "Offer to mentor",
  },
  {
    title: "Partner with us",
    body: "Organizations and communities interested in collaborating or supporting programs.",
    subject: "Partnership with E-Cell REC",
    cta: "Start a conversation",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="08"
        eyebrow="Contact"
        tone="dark"
        titleLines={[
          "Let's build",
          <span key="s" className="accent text-lavender">something.</span>,
        ]}
        intro="Questions, ideas, collaborations or just curious? We read every message."
      />

      {/* Primary contact */}
      <section className="dark-surface bg-ink pb-24 text-paper md:pb-32">
        <div className="container-x">
          <div className="border-t border-paper/15 pt-12">
            <Eyebrow tone="dark">Write to us</Eyebrow>
            <Reveal>
              <a
                href={mailto()}
                className="group mt-6 inline-flex max-w-full items-center gap-4 font-display text-[clamp(1.75rem,6.5vw,6rem)] font-medium leading-none tracking-[-0.045em]"
              >
                <span className="break-all bg-linear-to-r from-lavender to-lavender bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-2 transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_2px]">
                  {site.contact.email}
                </span>
                <ArrowUpRight aria-hidden className="size-[0.7em] shrink-0 text-lavender transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
              </a>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-px overflow-hidden rounded-sm border border-paper/10 bg-paper/10 md:grid-cols-3">
            <div className="bg-charcoal p-8 md:p-10">
              <Mail aria-hidden className="size-6 text-lavender" />
              <h2 className="eyebrow mt-10 text-muted-dark">Email</h2>
              <a href={mailto()} className="mt-3 block break-all text-xl transition-colors hover:text-lavender">
                {site.contact.email}
              </a>
              <p className="mt-2 text-sm text-muted-dark">For questions, ideas and collaborations.</p>
            </div>

            <div className="bg-charcoal p-8 md:p-10">
              <MapPin aria-hidden className="size-6 text-lavender" />
              <h2 className="eyebrow mt-10 text-muted-dark">Find us</h2>
              <address className="mt-3 text-xl not-italic leading-snug">
                {site.location.name}
                {site.location.lines.map((line) => (
                  <span key={line} className="block text-base text-paper/70">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={site.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-lavender underline-offset-4 hover:underline"
              >
                Open in Google Maps <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>

            <div className="bg-charcoal p-8 md:p-10">
              <h2 className="eyebrow text-muted-dark">Follow along</h2>
              <SocialLinks links={site.socials} tone="dark" variant="list" className="mt-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Ways to get involved */}
      <section id="join" className="scroll-mt-20 bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Get involved"
            title={
              <>
                Four ways to <span className="accent text-iris">join in.</span>
              </>
            }
            description="Pick the one that fits. Each opens a pre-filled email so we know how you'd like to help."
          />
          <ul className="mt-16 grid gap-4 md:grid-cols-2">
            {waysToJoin.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 2) * 0.08}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-ink/10 bg-mist p-8 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper md:p-10">
                  <div className="flex items-start justify-between gap-6">
                    <span className="font-mono text-sm text-muted transition-colors group-hover:text-lavender">
                      {pad(i + 1)}
                    </span>
                    <span aria-hidden className="size-16 rounded-full bg-lavender/60 blur-xl transition-colors group-hover:bg-iris" />
                  </div>
                  <h3 className="mt-10 font-display text-4xl font-medium tracking-[-0.04em]">{w.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted transition-colors group-hover:text-paper/70">
                    {w.body}
                  </p>
                  <div className="mt-auto pt-8">
                    <a
                      href={mailto(w.subject)}
                      className="inline-flex items-center gap-2 font-medium text-iris transition-colors group-hover:text-lavender"
                    >
                      {w.cta}
                      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 flex flex-col items-start gap-6 border-t border-ink/10 pt-10 md:flex-row md:items-center md:justify-between">
            <p className="max-w-lg text-muted">
              Have a question first? The FAQs cover membership, events and how
              to get started.
            </p>
            <ButtonLink href="/faqs" variant="outline">
              Browse FAQs
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
