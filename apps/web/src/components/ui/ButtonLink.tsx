import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "inverse" | "outline" | "outline-inverse";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-iris",
  inverse: "bg-paper text-ink hover:bg-sand",
  outline: "border border-ink/30 text-ink hover:border-ink",
  "outline-inverse": "border border-paper/40 text-paper hover:border-paper",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
};

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

/**
 * The site's button, rendered as a link. Restrained: 4px corners, one arrow
 * that shifts slightly on hover.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(
    "group/btn inline-flex h-12 items-center gap-3 rounded-sm px-6 text-[0.9375rem] font-medium transition-colors duration-200",
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1"
      />
    </>
  );

  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
        {newTab && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}

/** Secondary action: an underlined text link with an arrow. */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const classes = cn(
    "group/link inline-flex items-center gap-2 font-medium underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current",
    className,
  );
  const content = (
    <>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/link:translate-x-1" />
    </>
  );
  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
        {newTab && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
