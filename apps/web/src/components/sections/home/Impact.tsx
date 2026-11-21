import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { metrics, outcomes } from "@/content/impact";
import { pad } from "@/lib/cn";

export function Impact() {
  return (
    <section className="dark-surface relative isolate overflow-hidden bg-plum py-24 text-paper md:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="absolute -right-32 bottom-0 -z-10 size-[36rem] rounded-full bg-iris/30 blur-[140px]" />

      <div className="container-x">
        <SectionHeader
          tone="dark"
          index="05"
          eyebrow="Impact"
          title={
            <>
              Measured in <span className="accent text-lavender">people,</span> not posters.
            </>
          }
          description="What students take away matters more than any headline. Here's what we're building toward."
        />

        <ul className="mt-16 grid border-t border-paper/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {outcomes.map((o, i) => (
            <Reveal
              as="li"
              key={o.title}
              delay={i * 0.08}
              className="group border-b border-paper/15 py-8 transition-colors hover:bg-paper/[0.03] sm:px-6 sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 lg:first:pl-0"
            >
              <span className="font-mono text-sm text-lavender">{pad(i + 1)}</span>
              <h3 className="mt-10 font-display text-3xl font-medium tracking-[-0.03em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                {o.title}
              </h3>
              <p className="mt-3 max-w-xs leading-relaxed text-paper/65">{o.body}</p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className={m.value ? "font-display text-6xl font-semibold tracking-[-0.05em] md:text-7xl" : "text-outline font-display text-6xl font-semibold tracking-[-0.05em] text-lavender/70 md:text-7xl"}>
                {m.value ?? "TBA"}
              </p>
              <p className="eyebrow mt-3 text-muted-dark">{m.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-dark">
          Figures will be published once verified by E-Cell REC.
        </p>
      </div>
    </section>
  );
}
