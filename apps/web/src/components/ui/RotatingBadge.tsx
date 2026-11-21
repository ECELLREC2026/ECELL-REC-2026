import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Circular rotating text badge that links somewhere. */
export function RotatingBadge({
  href,
  text,
  label,
  className,
}: {
  href: string;
  text: string;
  /** Accessible name for the link. */
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "group relative grid size-36 place-items-center rounded-full md:size-40",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full animate-spin-slow"
      >
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-mono text-[15px] uppercase tracking-[0.32em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span
        aria-hidden
        className="grid size-16 place-items-center rounded-full bg-lavender text-ink transition-transform duration-500 ease-out-expo group-hover:scale-110 group-hover:rotate-45"
      >
        <ArrowUpRight className="size-6" />
      </span>
    </Link>
  );
}
