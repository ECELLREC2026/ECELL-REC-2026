import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="bg-paper">
      <div className="container-x pt-32 md:pt-48">
        <p className="text-muted">Entrepreneurship Cell · {site.institution}</p>
        <h1 className="mt-6 text-display font-medium tracking-[-0.04em]">
          <SplitHeadline lines={["We help REC students", "turn ideas into", "ventures."]} />
        </h1>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12">
          <Reveal delay={0.3} className="lg:col-span-4">
            <p className="text-lead text-ink/80">
              E-Cell REC runs workshops, founder talks, pitch competitions and
              mentorship for students of every branch and year. You don&apos;t
              need a startup or any experience to take part.
            </p>
            <ButtonLink href={site.joinHref} className="mt-8">
              Join E-Cell REC
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.4} className="lg:col-span-7 lg:col-start-6">
            <figure>
              <MediaFrame
                image={{
                  src: "/images/events/funding-essentials/group-photo-1.jpg",
                  alt: "Attendees of the Funding Essentials for Student Startups session standing together for a group photo in a classroom at Raghu Engineering College",
                }}
                alt="Attendees of the Funding Essentials session"
                priority
                className="aspect-[4/3] rounded-sm"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
              <figcaption className="mt-2 text-sm text-muted">
                After the Funding Essentials for Student Startups session, 29 August 2026.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
