import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { mailto, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact E-Cell REC to join the team, volunteer, mentor, partner or ask a question.",
};

const waysToJoin = [
  {
    title: "Become a member",
    body: "Join the team that plans and runs E-Cell events. Tell us your branch, year and which team interests you: events, design, marketing, tech, outreach, content or operations.",
    subject: "I'd like to join E-Cell REC",
    cta: "Email about membership",
  },
  {
    title: "Volunteer at an event",
    body: "Help with registration, logistics or hosting at a single event — a good way to see how E-Cell works before joining the team.",
    subject: "Volunteering at E-Cell REC events",
    cta: "Email about volunteering",
  },
  {
    title: "Mentor or speak",
    body: "For founders, alumni and professionals willing to give a talk, judge a competition or mentor a student team.",
    subject: "Mentoring / speaking at E-Cell REC",
    cta: "Email about mentoring",
  },
  {
    title: "Partner with us",
    body: "For organisations, incubators and student communities interested in co-hosting events or supporting programs.",
    subject: "Partnership with E-Cell REC",
    cta: "Email about partnerships",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        titleLines={["Contact", "E-Cell REC."]}
        intro="The fastest way to reach us is email. Tell us who you are and what you'd like to do, and we'll reply."
      />

      {/* Contact details */}
      <section className="border-t border-ink/10 bg-paper py-16 md:py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-sm font-sans font-medium text-muted">Email</h2>
            <a
              href={mailto()}
              className="mt-4 inline-block break-all font-display text-[clamp(1.75rem,4.4vw,3.5rem)] font-medium leading-tight tracking-[-0.03em] underline decoration-ink/20 decoration-2 underline-offset-8 transition-colors hover:decoration-iris"
            >
              {site.contact.email}
            </a>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-sm font-sans font-medium text-muted">Address</h2>
            <address className="mt-4 not-italic">
              {site.location.name}
              {site.location.lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <TextLink href={site.location.mapUrl} className="mt-4 text-sm">
              Open in Google Maps
            </TextLink>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-sm font-sans font-medium text-muted">Social</h2>
            <SocialLinks links={site.socials} className="mt-4" />
          </div>
        </div>
      </section>

      {/* Ways to get involved */}
      <section id="join" className="scroll-mt-20 bg-sand py-24 md:py-32">
        <div className="container-x">
          <h2 className="max-w-[18ch] text-title font-medium tracking-[-0.03em]">Ways to get involved</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Each link opens an email with the subject filled in, so we know what
            you&apos;re writing about.
          </p>
          <ul className="mt-16 grid border-t border-ink/15 md:grid-cols-2">
            {waysToJoin.map((w, i) => (
              <Reveal
                as="li"
                key={w.title}
                delay={(i % 2) * 0.06}
                className="border-b border-ink/15 py-8 md:odd:border-r md:odd:pr-12 md:even:pl-12"
              >
                <h3 className="text-heading font-medium tracking-[-0.02em]">{w.title}</h3>
                <p className="mt-2 max-w-md text-muted">{w.body}</p>
                <TextLink href={mailto(w.subject)} className="mt-6 text-iris">
                  {w.cta}
                </TextLink>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
