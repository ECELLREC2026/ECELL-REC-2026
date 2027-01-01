import Link from "next/link";
import { EventPoster } from "@/components/events/EventPoster";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatEventDate, splitEvents } from "@/content/events";

/** Upcoming events when there are any; otherwise the most recent ones. */
export function EventsHighlight() {
  const { upcomingEvents, pastEvents } = splitEvents();
  const showingUpcoming = upcomingEvents.length > 0;
  const list = (showingUpcoming ? upcomingEvents : pastEvents).slice(0, 3);
  if (list.length === 0) return null;

  return (
    <section className="bg-sand py-16 md:py-32">
      <div className="container-x">
        <SectionHeader
          title={showingUpcoming ? "Coming up" : "Recent events"}
          description={
            showingUpcoming
              ? undefined
              : "New events will be announced here."
          }
          action={<TextLink href="/events">All events</TextLink>}
        />

        <ul className="mt-10 md:mt-16">
          {list.map((event, i) => {
            const date = formatEventDate(event);
            const cover = event.photos?.[0] ?? event.image;
            return (
              <Reveal as="li" key={event.id} delay={i * 0.05}>
                <Link href={`/events#${event.id}`} className="group grid gap-6 py-8 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    {event.poster ? (
                      <EventPoster poster={event.poster} sizes="(min-width: 768px) 25vw, 100vw" />
                    ) : (
                      <MediaFrame
                        image={cover}
                        alt={cover?.alt ?? `${event.title} — photographs to be added`}
                        tone={event.tone}
                        label="Photos to be added"
                        zoomOnHover
                        className="aspect-[4/3] rounded-sm"
                        sizes="(min-width: 768px) 25vw, 100vw"
                      />
                    )}
                  </div>
                  <div className="md:col-span-8 md:col-start-5">
                    <p className="text-sm text-muted">
                      {event.category} · {date.full}
                    </p>
                    <h3 className="mt-2 text-heading font-medium group-hover:text-accent">
                      {event.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-ink-soft">{event.summary}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
