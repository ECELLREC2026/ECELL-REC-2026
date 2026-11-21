import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The E-Cell REC logo. Uses the official file once `site.logo.src` is set;
 * until then, renders a typographic wordmark with a simple mark.
 */
export function Logo({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      {site.logo.src ? (
        <Image
          src={site.logo.src}
          alt={site.logo.alt}
          width={site.logo.width}
          height={site.logo.height}
          priority
          className="h-9 w-auto"
        />
      ) : (
        <>
          <LogoMark className="size-9 transition-transform duration-700 ease-out-expo group-hover:rotate-90" />
          <span className="flex items-baseline gap-1.5 leading-none">
            <span className="font-display text-xl font-semibold tracking-[-0.04em]">E-Cell</span>
            <span className="font-mono text-[0.6875rem] font-medium tracking-[0.2em] opacity-70">REC</span>
          </span>
        </>
      )}
    </Link>
  );
}

/** Abstract mark: a spark inside a square — "ideas take shape". */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 36 36" className={className}>
      <rect width="36" height="36" rx="9" fill="#6a45ff" />
      <path
        d="M18 7 L20.6 15.4 L29 18 L20.6 20.6 L18 29 L15.4 20.6 L7 18 L15.4 15.4 Z"
        fill="#fbfaff"
      />
    </svg>
  );
}
