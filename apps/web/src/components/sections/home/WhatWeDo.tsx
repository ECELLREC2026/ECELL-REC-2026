import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { featuredInitiatives } from "@/content/initiatives";

/** A ruled table of programs: what each is and who it's for. */
export function WhatWeDo() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          title="What we run"
          description="Four formats, each built to move an idea one step further. Most are open to every student at REC."
          action={<TextLink href="/initiatives">All initiatives</TextLink>}
        />

        <div className="mt-16 hidden border-b border-ink/15 pb-4 text-sm text-muted md:grid md:grid-cols-12 md:gap-8">
          <span className="md:col-span-3">Initiative</span>
          <span className="md:col-span-5">What it is</span>
          <span className="md:col-span-4">Who it&apos;s for</span>
        </div>
        <ul className="mt-12 border-t border-ink/15 md:mt-0 md:border-t-0">
          {featuredInitiatives.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.05} className="border-b border-ink/15">
              <Link
                href={`/initiatives#${item.id}`}
                className="group grid gap-2 py-8 md:grid-cols-12 md:gap-8"
              >
                <span className="flex items-center gap-2 font-display text-2xl font-medium tracking-[-0.02em] md:col-span-3">
                  {item.title}
                  <ArrowRight aria-hidden className="size-5 -translate-x-1 text-iris opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
                <span className="text-ink/80 md:col-span-5">{item.summary}</span>
                <span className="text-muted md:col-span-4">{item.forWho}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
