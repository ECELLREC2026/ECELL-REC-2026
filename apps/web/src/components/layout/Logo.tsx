import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The E-Cell REC logo. Uses the official file once `site.logo.src` is set;
 * until then, renders a plain typographic wordmark.
 */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className={cn("inline-flex items-center gap-2", className)}
    >
      {site.logo.src ? (
        <Image
          src={site.logo.src}
          alt={site.logo.alt}
          width={site.logo.width}
          height={site.logo.height}
          priority
          className="h-8 w-auto"
        />
      ) : (
        <>
          <span aria-hidden className="block size-3 bg-iris" />
          <span className="font-display text-xl font-semibold tracking-[-0.03em]">E-Cell REC</span>
        </>
      )}
    </Link>
  );
}
