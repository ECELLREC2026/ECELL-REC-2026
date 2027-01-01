import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The E-Cell REC logo, linking home. The official logo is black on a
 * transparent background; `inverted` renders it white for the deep bands (footer).
 * Falls back to a text wordmark if `site.logo.src` is null.
 */
export function Logo({
  className,
  onClick,
  inverted,
}: {
  className?: string;
  onClick?: () => void;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className={cn("inline-flex min-h-11 items-center", className)}
    >
      {site.logo.src ? (
        <Image
          src={site.logo.src}
          alt=""
          width={site.logo.width}
          height={site.logo.height}
          priority
          className={cn("h-10 w-auto md:h-12", inverted && "invert")}
        />
      ) : (
        <span className="font-display text-xl font-semibold">E-Cell REC</span>
      )}
    </Link>
  );
}
