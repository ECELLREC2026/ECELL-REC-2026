import { MapPin } from "lucide-react";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { formatEventDate } from "@/content/events";
import type { EventItem } from "@/content/types";
import { cn } from "@/lib/cn";

type EventCardProps = {
  event: EventItem;
  seed?: number;
  /** "feature" renders a taller image for hero placements. */
  size?: "default" | "feature";
  headingLevel?: "h2" | "h3";
};

/** Upcoming-event card, designed for dark surfaces. */
export function EventCard({
  event,
  seed = 0,
  size = "default",
  headingLevel: Heading = "h3",
}: EventCardProps) {
  const date = formatEventDate(event);
  return (
    <article className="group flex h-full flex-col">
      <ImageReveal className="relative">
        <MediaFrame
          image={event.image}
          alt={event.image?.alt ?? `Placeholder artwork for ${event.title}`}
          tone={event.tone}
          seed={seed}
          zoomOnHover
          label="Event image"
          className={cn("rounded-sm", size === "feature" ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3]")}
          sizes={size === "feature" ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
        />
        <div className="absolute left-4 top-4 flex min-w-16 flex-col items-center rounded-xs bg-paper px-3 py-2 text-ink">
          <span className="font-display text-2xl font-semibold leading-none tracking-tight">{date.day}</span>
          <span className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">{date.month}</span>
        </div>
        {event.isSample && (
          <Tag tone="dark" className="absolute right-4 top-4 bg-ink/70 backdrop-blur">
            Sample event
          </Tag>
        )}
      </ImageReveal>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Tag tone="iris">
          <span aria-hidden className="size-1.5 animate-pulse-dot rounded-full bg-white" />
          Upcoming
        </Tag>
        <Tag tone="dark">{event.category}</Tag>
      </div>

      <Heading
        className={cn(
          "mt-4 font-display font-medium tracking-[-0.035em]",
          size === "feature" ? "text-4xl md:text-5xl" : "text-3xl",
        )}
      >
        {event.title}
      </Heading>
      <p className="mt-3 max-w-md leading-relaxed text-paper/70">{event.summary}</p>

      <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-dark">
        <div className="flex items-center gap-2">
          <dt className="sr-only">Date</dt>
          <dd>{date.full}</dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="sr-only">Location</dt>
          <MapPin aria-hidden className="size-4 text-lavender" />
          <dd>{event.location}</dd>
        </div>
      </dl>

      <div className="mt-auto pt-7">
        <ButtonLink
          href={event.registrationUrl ?? "/contact"}
          variant="outline-light"
        >
          {event.registrationUrl ? "Register" : "Get notified"}
        </ButtonLink>
      </div>
    </article>
  );
}
