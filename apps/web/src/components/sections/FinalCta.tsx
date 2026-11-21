import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { mailto } from "@/content/site";

type FinalCtaProps = {
  title?: ReactNode;
  body?: ReactNode;
  buttonLabel?: string;
  subject?: string;
};

/** Closing call to action: one clear next step. */
export function FinalCta({
  title = "Joining starts with an email.",
  body = "Tell us your name, branch and year, and what you'd like to do — organise events, design, write, build or just learn. We'll reply when recruitment opens.",
  buttonLabel = "Email E-Cell REC",
  subject = "I'd like to join E-Cell REC",
}: FinalCtaProps) {
  return (
    <section className="on-dark bg-charcoal text-paper">
      <div className="container-x grid gap-8 py-20 md:py-32 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h2 className="max-w-[16ch] text-title font-medium tracking-[-0.03em]">{title}</h2>
        </Reveal>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-lg text-muted-dark">{body}</p>
          <ButtonLink href={mailto(subject)} variant="inverse" className="mt-8">
            {buttonLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
