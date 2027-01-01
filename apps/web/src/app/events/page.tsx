import type { Metadata } from "next";
import { EventCard } from "@/components/events/EventCard";
import { PastEvent } from "@/components/events/PastEvent";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { TextLink } from "@/components/ui/ButtonLink";
import { splitEvents } from "@/content/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Events at Raghu Engineering College for student entrepreneurs, including Build & Deploy, Ideathon 5.0, Brand Your Startup and Eureka! Road to Enterprise 2026.",
};

/** Rebuilt hourly at most, so finished events move to Past by themselves. */
export const revalidate = 3600;

export default function EventsPage() {
  const { upcomingEvents, pastEvents } = splitEvents();

  return (
    <>
      <PageHero
        titleLines={["Pitches, sessions", "and workshops"]}
        intro="Events for students who want to start something — from pitching an idea to a jury to deploying a working project."
      >
        <nav aria-label="Events on this page">
          <ul className="flex flex-wrap gap-x-6">
            {pastEvents.map((e) => (
              <li key={e.id}>
                <a href={`#${e.id}`} className="touch-target underline decoration-line underline-offset-4 hover:decoration-ink">
                  {e.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section aria-labelledby="upcoming-heading" className="bg-sand py-16 md:py-24">
        <div className="container-x">
          <h2 id="upcoming-heading" className="text-title font-extrabold uppercase">
            Upcoming
          </h2>
          {upcomingEvents.length > 0 ? (
            <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event, i) => (
                <li key={event.id} id={event.id} className="scroll-mt-24">
                  <EventCard event={event} index={i} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 max-w-xl">
              <p className="text-lead text-ink-soft">
                No events are scheduled right now. New events will be listed
                here with dates and registration links.
              </p>
              <TextLink href="/contact" className="mt-6">
                Ask to be notified
              </TextLink>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="past-heading" className="bg-paper py-16 md:py-24">
        <div className="container-x">
          <h2 id="past-heading" className="text-title font-extrabold uppercase">
            Past events
          </h2>
          <div className="mt-12 space-y-16 md:space-y-24">
            {pastEvents.map((event) => (
              <PastEvent key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        title="Suggest a speaker or topic"
        body="Tell us who you'd like to hear from or what you'd like to learn. Many sessions start as student suggestions."
        buttonLabel="Send a suggestion"
        subject="Event suggestion for E-Cell REC"
      />
    </>
  );
}
