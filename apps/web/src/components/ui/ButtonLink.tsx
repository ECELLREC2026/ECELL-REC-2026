import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "light" | "dark" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-iris text-white hover:bg-iris-deep",
  light: "bg-paper text-ink hover:bg-lilac",
  dark: "bg-ink text-paper hover:bg-graphite",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  "outline-light":
    "border border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
  /** Hide the trailing arrow icon. */
  plain?: boolean;
  onClick?: () => void;
};

/**
 * The site's button, always rendered as a link. Internal paths use
 * `next/link`; `http`, `mailto:` and `tel:` links use a plain anchor.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  plain,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(
    "group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors duration-300",
    size === "lg" ? "h-14 px-7 text-base" : "h-11 px-5 text-sm",
    variants[variant],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {!plain && (
        <span
          aria-hidden
          className="relative -mr-1 grid size-5 place-items-center overflow-hidden"
        >
          <ArrowUpRight
            className="size-4 transition-transform duration-500 ease-out-expo group-hover/btn:-translate-y-5 group-hover/btn:translate-x-5"
            strokeWidth={2}
          />
          <ArrowUpRight
            className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
            strokeWidth={2}
          />
        </span>
      )}
    </>
  );

  const isExternal = /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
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
