import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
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
  title = "Joining starts with an email",
  body = "Tell us your name, branch and year, and what you'd like to do — organise events, design, write, build or just learn. We'll reply when recruitment opens.",
  buttonLabel = "Email E-Cell REC",
  subject = "I'd like to join E-Cell REC",
}: FinalCtaProps) {
  return (
    <section className="overflow-clip bg-paper text-ink">
      <div className="container-x grid gap-8 pb-8 pt-20 md:pt-32 lg:grid-cols-12 lg:items-end">
        <Parallax speed={-30} className="lg:col-span-7">
          <Reveal>
            <h2 className="max-w-[14ch] text-display font-extrabold uppercase">{title}</h2>
          </Reveal>
        </Parallax>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-lg text-ink-soft">{body}</p>
          <ButtonLink href={mailto(subject)} className="mt-8">
            {buttonLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
