import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatEventDate, pastEvents, upcomingEvents } from "@/content/events";

/** Upcoming events when there are any; otherwise the most recent ones. */
export function EventsHighlight() {
  const showingUpcoming = upcomingEvents.length > 0;
  const list = (showingUpcoming ? upcomingEvents : pastEvents).slice(0, 3);
  if (list.length === 0) return null;

  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          title={showingUpcoming ? "Coming up" : "Recent events"}
          description={
            showingUpcoming
              ? "Upcoming sessions and how to take part."
              : "What happened at recent sessions on campus. New events will be announced here."
          }
          action={<TextLink href="/events">All events</TextLink>}
        />

        <ul className="mt-16 border-t border-ink/15">
          {list.map((event, i) => {
            const date = formatEventDate(event);
            const cover = event.photos?.[0] ?? event.image;
            return (
              <Reveal as="li" key={event.id} delay={i * 0.05} className="border-b border-ink/15">
                <Link href={`/events#${event.id}`} className="group grid gap-6 py-8 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    <MediaFrame
                      image={cover}
                      alt={cover?.alt ?? `${event.title} — photographs to be added`}
                      tone={event.tone}
                      label="Photos to be added"
                      zoomOnHover
                      className="aspect-[4/3] rounded-sm"
                      sizes="(min-width: 768px) 25vw, 100vw"
                    />
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-sm text-muted">
                      {event.category} · {date.full}
                    </p>
                    <h3 className="mt-2 text-heading font-medium tracking-[-0.02em] group-hover:text-iris">
                      {event.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-ink/80">{event.summary}</p>
                  </div>
                  <dl className="grid content-start gap-2 text-sm md:col-span-3">
                    {event.results?.[0] && (
                      <div>
                        <dt className="text-muted">Winner</dt>
                        <dd>{event.results[0].name}</dd>
                      </div>
                    )}
                    {event.speaker && (
                      <div>
                        <dt className="text-muted">Speaker</dt>
                        <dd>{event.speaker}</dd>
                      </div>
                    )}
                    {event.participation && (
                      <div>
                        <dt className="text-muted">Participation</dt>
                        <dd>{event.participation}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-muted">Where</dt>
                      <dd>{event.location}</dd>
                    </div>
                  </dl>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
