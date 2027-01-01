import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { mailto, site } from "@/content/site";

type FinalCtaProps = {
  title?: ReactNode;
  body?: ReactNode;
  buttonLabel?: string;
  /** Opens an email with this subject. Without it, the button opens the membership form. */
  subject?: string;
};

/** Closing call to action: one clear next step. */
export function FinalCta({
  title = "Joining starts with a form",
  body = "Tell us what you'd like to do: organise events, design, write, build or just learn. You don't need prior experience.",
  buttonLabel = "Join E-Cell REC",
  subject,
}: FinalCtaProps) {
  return (
    <section className="overflow-clip bg-paper text-ink">
      <div className="container-x grid gap-8 pb-8 pt-20 md:pt-32 lg:grid-cols-12 lg:items-end">
        <Parallax speed={-30} className="max-md:transform-none! lg:col-span-7">
          <Reveal>
            <h2 className="max-w-[14ch] text-display font-extrabold uppercase">{title}</h2>
          </Reveal>
        </Parallax>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-lg text-ink-soft">{body}</p>
          <ButtonLink href={subject ? mailto(subject) : site.joinHref} className="mt-8">
            {buttonLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
