import type { Metadata } from "next";
import { Check } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { events, formatEventDate, pastEvents, upcomingEvents } from "@/content/events";
import { pad } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past workshops, talks and competitions from E-Cell REC.",
};

export default function EventsPage() {
  const hasSamples = events.some((e) => e.isSample);

  return (
    <>
      <PageHero
        index="04"
        eyebrow="Events"
        tone="dark"
        titleLines={[
          "Where ideas",
          "meet the",
          <span key="s" className="accent text-lavender">stage.</span>,
        ]}
        intro="Workshops to learn, talks to get inspired and competitions to test what you've got. Most events are open to every student."
        aside={
          <div className="flex gap-10">
            <div>
              <p className="eyebrow text-muted-dark">Upcoming</p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-tight">{pad(upcomingEvents.length)}</p>
            </div>
            <div>
              <p className="eyebrow text-muted-dark">Completed</p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-tight">{pad(pastEvents.length)}</p>
            </div>
          </div>
        }
      />

      {/* Upcoming */}
      <section
        aria-labelledby="upcoming-heading"
        className="dark-surface relative overflow-hidden bg-charcoal py-20 text-paper md:py-28"
      >
        <div aria-hidden className="pointer-events-none absolute -right-40 top-20 size-[30rem] rounded-full bg-iris/20 blur-[120px]" />
        <div className="container-x relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="upcoming-heading" className="font-display text-title font-medium tracking-[-0.04em]">
              Upcoming
            </h2>
            {hasSamples && (
              <p className="max-w-sm text-sm text-muted-dark">
                Sample listings — official events, dates and registration links
                will be added here.
              </p>
            )}
          </div>

          {upcomingEvents.length > 0 ? (
            <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
              {upcomingEvents.map((event, i) => (
                <li key={event.id}>
                  <EventCard event={event} seed={i} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 text-lead text-paper/70">
              Nothing scheduled right now — new events are announced soon.
            </p>
          )}
        </div>
      </section>

      {/* Past — compact archive list */}
      <section aria-labelledby="past-heading" className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Archive"
            title={
              <span id="past-heading">
                Past <span className="accent text-iris">events.</span>
              </span>
            }
            description="A look back at sessions that have already happened."
          />

          <ul className="mt-14 border-t border-ink/15">
            {pastEvents.map((event, i) => {
              const date = formatEventDate(event);
              return (
                <Reveal
                  as="li"
                  key={event.id}
                  delay={i * 0.05}
                  className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 border-b border-ink/15 py-6 md:grid-cols-[7rem_1fr_auto] md:gap-x-10"
                >
                  <MediaFrame
                    image={event.image}
                    alt={event.image?.alt ?? `Placeholder artwork for ${event.title}`}
                    tone={event.tone}
                    seed={i + 2}
                    label=" "
                    className="aspect-square w-20 rounded-xs grayscale transition-[filter] duration-500 group-hover:grayscale-0 md:w-28"
                    sizes="112px"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag className="text-muted">
                        <Check aria-hidden className="size-3" strokeWidth={3} />
                        Completed
                      </Tag>
                      <Tag>{event.category}</Tag>
                      {event.isSample && <Tag tone="outline" className="text-muted">Sample</Tag>}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.03em] text-ink/80 transition-colors group-hover:text-ink md:text-4xl">
                      {event.title}
                    </h3>
                    <p className="mt-2 hidden max-w-xl text-muted sm:block">{event.summary}</p>
                  </div>
                  <p className="col-span-2 font-mono text-sm text-muted md:col-span-1 md:text-right">
                    {date.full}
                    <span className="block">{event.location}</span>
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <FinalCta
        title={
          <>
            Got a speaker or event <span className="accent">idea?</span>
          </>
        }
        body="Some of the best sessions start as a student suggestion. Tell us who you'd love to hear from or what you'd like to learn."
      />
    </>
  );
}
