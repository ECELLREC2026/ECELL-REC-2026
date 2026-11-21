import Image from "next/image";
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
    <article id={event.id} aria-labelledby={`${event.id}-title`} className="scroll-mt-24 border-t border-ink pt-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-muted">{event.category}</p>
          <h3 id={`${event.id}-title`} className="mt-2 text-title font-medium tracking-[-0.03em]">
            {event.title}
          </h3>
          <p className="mt-6 text-lead">{event.summary}</p>
          {event.overview && <p className="mt-4 text-lg text-muted">{event.overview}</p>}
        </div>

        <dl className="grid content-start gap-x-6 gap-y-2 self-start border-t border-ink/15 pt-4 text-sm sm:grid-cols-[8rem_1fr] lg:col-span-4 lg:col-start-9">
          {details
            .filter(([, v]) => v)
            .map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted">{label}</dt>
                <dd className="mb-2 sm:mb-0">{value}</dd>
              </div>
            ))}
        </dl>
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

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        {event.highlights && (
          <div className="lg:col-span-7">
            <h4 className="font-display text-heading font-medium tracking-[-0.02em]">{event.highlights.heading}</h4>
            <ul className="mt-6">
              {event.highlights.items.map((item) => (
                <li key={item} className="border-t border-ink/15 py-4 text-ink/80">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {event.results && (
          <div className="lg:col-span-4 lg:col-start-9">
            <h4 className="font-display text-heading font-medium tracking-[-0.02em]">Results</h4>
            <ol className="mt-6">
              {event.results.map((r) => (
                <li key={r.name} className="grid grid-cols-[5rem_1fr] border-t border-ink/15 py-4">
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

      {more.length > 0 && (
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label={`More photos from ${event.title}`}>
          {more.map((photo) => (
            <li key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      )}

      {event.note && <p className="mt-8 border-l-2 border-iris pl-4 text-sm text-muted">{event.note}</p>}
    </article>
  );
}
