import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="container-x pb-24 pt-32 md:pb-32 md:pt-48">
        <p className="text-muted">Error 404</p>
        <h1 className="mt-4 max-w-[14ch] text-display font-medium tracking-[-0.04em]">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-8 max-w-md text-lead text-ink/80">
          The link may be broken or the page may have moved.
        </p>
        <ButtonLink href="/" className="mt-8">
          Go to the home page
        </ButtonLink>
      </div>
    </section>
  );
}
