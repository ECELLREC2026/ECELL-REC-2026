import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/content/site";

type FinalCtaProps = {
  title?: ReactNode;
  body?: string;
};

/** Closing call to action, shared by several pages. */
export function FinalCta({
  title = (
    <>
      Your idea
      <br />
      deserves a <span className="accent">team.</span>
    </>
  ),
  body = "Whether you have a startup, a spark or just a lot of questions — there's a place for you at E-Cell REC.",
}: FinalCtaProps) {
  return (
    <section className="dark-surface relative isolate overflow-hidden bg-iris text-white">
      <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[30rem] rounded-full border border-white/20 md:size-[44rem]" />
      <div aria-hidden className="absolute -right-4 top-20 -z-10 size-[22rem] rounded-full border border-white/15 md:size-[34rem]" />
      <div aria-hidden className="absolute -bottom-40 left-1/4 -z-10 size-[30rem] rounded-full bg-iris-deep blur-[100px]" />

      <div className="container-x py-24 md:py-36">
        <p className="eyebrow flex items-center gap-3 text-white/75">
          <span aria-hidden className="inline-block size-1.5 bg-white" />
          Get involved
        </p>
        <Reveal>
          <h2 className="mt-8 max-w-[14ch] font-display text-display font-medium tracking-[-0.045em]">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lead text-white/85">{body}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={site.joinHref} variant="light" size="lg">
              Join E-Cell
            </ButtonLink>
            <ButtonLink href="/faqs" variant="outline-light" size="lg">
              Read the FAQs
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
