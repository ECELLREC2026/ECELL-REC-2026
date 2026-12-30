import { EventPoster } from "@/components/events/EventPoster";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { formatEventDate } from "@/content/events";
import type { EventItem } from "@/content/types";

/** An upcoming event with its image, details and one clear action. */
export function EventCard({ event, index = 0 }: { event: EventItem; index?: number }) {
  const date = formatEventDate(event);
  return (
    <Reveal as="article" delay={index * 0.06} className="flex h-full flex-col">
      {event.poster ? (
        <EventPoster poster={event.poster} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
      ) : (
        <MediaFrame
          image={event.image}
          alt={event.image?.alt ?? `Placeholder image for ${event.title}`}
          tone={event.tone}
          label={`Photo: ${event.title}`}
          className="aspect-[4/3] rounded-sm"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      )}
      <p className="mt-6 text-sm text-muted">
        {event.category}
        {event.isSample && " · Sample listing"}
      </p>
      <h3 className="mt-2 text-heading font-medium">{event.title}</h3>
      <p className="mt-2 text-ink-soft">{event.summary}</p>
      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 pt-4 text-sm">
        <dt className="text-muted">When</dt>
        <dd>
          {date.full}
          {event.time && `, ${event.time}`}
        </dd>
        <dt className="text-muted">Where</dt>
        <dd>{event.location ?? "Venue to be announced"}</dd>
        {event.audience && (
          <>
            <dt className="text-muted">Who</dt>
            <dd>{event.audience}</dd>
          </>
        )}
      </dl>
      <div className="mt-auto pt-8">
        <ButtonLink
          href={event.registrationUrl ?? "/contact"}
          variant="outline"
        >
          {event.registrationUrl ? "Register" : "Ask to be notified"}
        </ButtonLink>
      </div>
    </Reveal>
  );
}
