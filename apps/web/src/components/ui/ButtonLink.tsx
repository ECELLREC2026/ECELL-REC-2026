import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "inverse" | "outline" | "outline-inverse";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-110",
  inverse: "bg-accent text-on-accent hover:brightness-110",
  outline: "bg-sand text-ink hover:bg-stone",
  "outline-inverse": "bg-paper text-ink hover:bg-ink-soft",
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
 * The site's button, rendered as a link. Violet fill, sentence case; lifts with a small springy overshoot on hover. The right padding is 4px
 * tighter than the left: the arrow is lighter than a letter, so equal padding
 * would look off-centre (optical centring).
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(
    "group/btn inline-flex h-12 min-w-11 items-center gap-3 whitespace-nowrap rounded-sm pl-6 pr-5 text-[0.9375rem] font-medium transition-[filter,transform] duration-300 ease-spring hover:-translate-y-0.5 active:translate-y-0",
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-300 ease-spring group-hover/btn:translate-x-1"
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
    "group/link touch-target gap-2 font-medium underline decoration-line underline-offset-4 transition-colors hover:decoration-current",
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
