import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { featuredInitiatives } from "@/content/initiatives";
import { pad } from "@/lib/cn";

/** Editorial index list — rows flood with ink on hover. */
export function FeaturedInitiatives() {
  return (
    <section className="bg-mist py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Initiatives"
          title={
            <>
              Programs that turn <span className="accent text-iris">curiosity</span> into momentum.
            </>
          }
          description="Workshops, talks, competitions and programs designed to move ideas forward — one step at a time."
          action={
            <ButtonLink href="/initiatives" variant="outline">
              All initiatives
            </ButtonLink>
          }
        />

        <ul className="mt-16 border-t border-ink/15 md:mt-20">
          {featuredInitiatives.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.06}>
              <Link
                href={`/initiatives#${item.id}`}
                className="group relative grid grid-cols-12 items-center gap-x-4 gap-y-2 overflow-hidden border-b border-ink/15 py-7 md:py-9"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />
                <span className="relative col-span-2 font-mono text-sm text-muted transition-colors group-hover:text-lavender md:col-span-1 md:pl-2">
                  {pad(i + 1)}
                </span>
                <span className="relative col-span-9 font-display text-[2rem] font-medium leading-none tracking-[-0.04em] transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-paper md:col-span-5 md:text-6xl">
                  {item.title}
                </span>
                <span className="relative col-span-10 col-start-3 text-sm text-muted transition-colors group-hover:text-paper/70 md:col-span-4 md:col-start-auto md:text-base">
                  <span className="eyebrow mb-1 block text-iris transition-colors group-hover:text-lavender">
                    {item.category}
                  </span>
                  {item.summary}
                </span>
                <span
                  aria-hidden
                  className="relative col-span-1 row-start-1 grid size-10 place-items-center justify-self-end rounded-full border border-ink/20 transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-lavender group-hover:bg-lavender md:col-start-12 md:mr-2 md:size-12"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
