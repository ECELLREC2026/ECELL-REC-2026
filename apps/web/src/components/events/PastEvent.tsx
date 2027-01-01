import Image from "next/image";
import { EventPoster } from "@/components/events/EventPoster";
import { Reveal } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { formatEventDate } from "@/content/events";
import type { EventItem } from "@/content/types";

/** Full write-up of a completed event: details, what happened, results, photos. */
export function PastEvent({ event }: { event: EventItem }) {
  const date = formatEventDate(event);
  const [cover, ...more] = event.photos ?? [];

  const details: [string, string | undefined][] = [
    ["Date", date.full],
    ["Time", event.time],
    ["Venue", event.location],
    ["Format", event.format],
    ["Speaker", event.speaker],
    ["Participation", event.participation],
    ["For", event.audience],
    ["Organised by", event.organizer],
  ];

  return (
    <article id={event.id} aria-labelledby={`${event.id}-title`} className="scroll-mt-24 pt-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {event.poster && (
          <Reveal className="max-w-md lg:col-span-4">
            <EventPoster poster={event.poster} sizes="(min-width: 1024px) 32vw, (min-width: 480px) 28rem, 100vw" />
          </Reveal>
        )}

        <div className={event.poster ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-8"}>
          <p className="text-muted">{event.category}</p>
          <h3 id={`${event.id}-title`} className="mt-2 text-title font-extrabold uppercase">
            {event.title}
          </h3>
          <p className="mt-6 text-lead">{event.summary}</p>
          {event.overview && <p className="mt-4 text-lg text-muted">{event.overview}</p>}

          <dl className="mt-8 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-2 text-sm sm:gap-x-6 sm:grid-cols-[8rem_1fr]">
            {details
              .filter(([, v]) => v)
              .map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>

          <div className="mt-12 grid gap-12 sm:grid-cols-2">
            {event.highlights && (
              <div>
                <h4 className="font-display text-heading font-medium">{event.highlights.heading}</h4>
                <ul className="mt-4 space-y-3 text-ink-soft">
                  {event.highlights.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {event.results && (
              <div>
                <h4 className="font-display text-heading font-medium">Results</h4>
                <ol className="mt-4 space-y-4">
                  {event.results.map((r) => (
                    <li key={r.name} className="grid grid-cols-[5rem_1fr]">
                      <span className="text-muted">{r.place}</span>
                      <span>
                        <span className="block font-display text-xl font-medium">{r.name}</span>
                        <span className="text-sm text-muted">Team lead: {r.teamLead}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>

      {cover && (
        <Reveal className="mt-12">
          <MediaFrame
            image={cover}
            alt={cover.alt}
            className="aspect-[16/9] rounded-sm"
            sizes="(min-width: 1440px) 1344px, 100vw"
          />
        </Reveal>
      )}

      {more.length > 0 && (
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label={`More photos from ${event.title}`}>
          {more.map((photo) => (
            <li key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      )}

      {event.note && <p className="mt-8 text-sm text-muted">{event.note}</p>}
    </article>
  );
}
