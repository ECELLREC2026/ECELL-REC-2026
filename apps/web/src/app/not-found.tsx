import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="dark-surface relative isolate flex min-h-[85svh] items-center overflow-hidden bg-ink text-paper">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/30 blur-[140px]" />
      <div className="container-x pb-20 pt-32">
        <p className="eyebrow text-muted-dark">Error 404</p>
        <h1 className="mt-6 max-w-[12ch] font-display text-display font-medium tracking-[-0.045em]">
          This page isn&apos;t built <span className="accent text-lavender">yet.</span>
        </h1>
        <p className="mt-8 max-w-md text-lead text-paper/70">
          Every great venture has a few dead ends. Let&apos;s get you back to
          something that exists.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="light" size="lg">
            Back home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-light" size="lg">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
