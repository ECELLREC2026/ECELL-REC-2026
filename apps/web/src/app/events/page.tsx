import type { Metadata } from "next";
import { EventCard } from "@/components/events/EventCard";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { events, formatEventDate, pastEvents, upcomingEvents } from "@/content/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past workshops, talks and competitions from E-Cell REC.",
};

export default function EventsPage() {
  const hasSamples = events.some((e) => e.isSample);

  return (
    <>
      <PageHero
        titleLines={["Workshops, talks", "and competitions."]}
        intro="Most E-Cell events are open to every REC student. Each listing says who it's for, where it happens and how to sign up."
      >
        {hasSamples && (
          <p className="border-l-2 border-iris pl-4 text-muted">
            The events below are sample listings that show the format. Real
            dates and registration links will be posted here.
          </p>
        )}
      </PageHero>

      <section aria-labelledby="upcoming-heading" className="border-t border-ink/10 bg-paper py-16 md:py-24">
        <div className="container-x">
          <h2 id="upcoming-heading" className="text-title font-medium tracking-[-0.03em]">
            Upcoming
          </h2>
          {upcomingEvents.length > 0 ? (
            <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event, i) => (
                <li key={event.id}>
                  <EventCard event={event} index={i} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-lead text-muted">
              Nothing is scheduled right now. New events will be listed here.
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="past-heading" className="bg-sand py-16 md:py-24">
        <div className="container-x">
          <SectionHeader id="past-heading" title="Past events" description="Sessions that have already taken place." />
          <ul className="mt-12 border-t border-ink/15">
            {pastEvents.map((event, i) => {
              const date = formatEventDate(event);
              return (
                <Reveal
                  as="li"
                  key={event.id}
                  delay={i * 0.04}
                  className="grid gap-2 border-b border-ink/15 py-6 md:grid-cols-12 md:gap-8"
                >
                  <p className="text-muted md:col-span-2">{date.full}</p>
                  <h3 className="text-xl font-medium tracking-[-0.01em] md:col-span-3">{event.title}</h3>
                  <p className="text-ink/80 md:col-span-5">{event.summary}</p>
                  <p className="text-sm text-muted md:col-span-2 md:text-right">
                    {event.category}
                    {event.isSample && <span className="block">Sample listing</span>}
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <FinalCta
        title="Suggest a speaker or topic."
        body="Tell us who you'd like to hear from or what you'd like to learn. Many of our sessions start as student suggestions."
        buttonLabel="Send a suggestion"
        subject="Event suggestion for E-Cell REC"
      />
    </>
  );
}
