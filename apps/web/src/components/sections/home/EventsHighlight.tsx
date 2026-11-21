import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatEventDate, upcomingEvents } from "@/content/events";

export function EventsHighlight() {
  if (upcomingEvents.length === 0) return null;
  const samples = upcomingEvents.some((e) => e.isSample);

  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          title="Coming up"
          description={
            samples
              ? "These are sample listings that show the format. Real dates and registration links will be posted here."
              : "Upcoming sessions and how to take part."
          }
          action={<TextLink href="/events">All events</TextLink>}
        />

        <ul className="mt-16 border-t border-ink/15">
          {upcomingEvents.map((event, i) => {
            const date = formatEventDate(event);
            return (
              <Reveal
                as="li"
                key={event.id}
                delay={i * 0.05}
                className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-12 md:gap-8"
              >
                <p className="font-display text-xl font-medium md:col-span-2">{date.full}</p>
                <div className="md:col-span-6">
                  <h3 className="text-heading font-medium tracking-[-0.02em]">{event.title}</h3>
                  <p className="mt-2 max-w-xl text-ink/80">{event.summary}</p>
                </div>
                <dl className="grid gap-1 text-sm text-muted md:col-span-4">
                  <div>
                    <dt className="sr-only">Type</dt>
                    <dd>{event.category}{event.isSample && " · Sample listing"}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Who it&apos;s for</dt>
                    <dd>{event.audience}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Where</dt>
                    <dd>{event.location}</dd>
                  </div>
                </dl>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
