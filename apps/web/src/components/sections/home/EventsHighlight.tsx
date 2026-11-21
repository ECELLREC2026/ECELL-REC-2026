import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatEventDate, upcomingEvents } from "@/content/events";

export function EventsHighlight() {
  const [feature, ...rest] = upcomingEvents;
  if (!feature) return null;

  return (
    <section className="dark-surface relative overflow-hidden bg-charcoal py-24 text-paper md:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 size-[32rem] rounded-full bg-iris/20 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeader
          tone="dark"
          index="03"
          eyebrow="Events"
          title={
            <>
              What&apos;s <span className="accent text-lavender">next</span> on the calendar.
            </>
          }
          description="Workshops, talks and competitions — open doors for anyone curious about building."
          action={
            <ButtonLink href="/events" variant="outline-light">
              All events
            </ButtonLink>
          }
        />

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <EventCard event={feature} size="feature" seed={0} />
          </div>

          <div className="lg:col-span-5 lg:pt-2">
            <p className="eyebrow text-muted-dark">Also coming up</p>
            <ul className="mt-5 border-t border-paper/10">
              {rest.map((event, i) => {
                const date = formatEventDate(event);
                return (
                  <Reveal as="li" key={event.id} delay={i * 0.08} className="border-b border-paper/10">
                    <Link href="/events" className="group flex items-center gap-5 py-6">
                      <span className="flex w-14 shrink-0 flex-col items-center border border-paper/15 py-2 transition-colors group-hover:border-lavender group-hover:bg-lavender group-hover:text-ink">
                        <span className="font-display text-xl font-semibold leading-none">{date.day}</span>
                        <span className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] opacity-70">{date.month}</span>
                      </span>
                      <span className="flex-1">
                        <span className="eyebrow block text-lavender">{event.category}</span>
                        <span className="mt-1 block font-display text-2xl font-medium tracking-[-0.03em]">{event.title}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-5 text-muted-dark transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:text-lavender" />
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-dark">
              Event details shown here are samples. Official dates and
              registrations will be published on the events page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
