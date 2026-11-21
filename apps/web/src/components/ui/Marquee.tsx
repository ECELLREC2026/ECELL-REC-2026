import { Fragment } from "react";
import { cn } from "@/lib/cn";

type MarqueeProps = {
  items: string[];
  className?: string;
  itemClassName?: string;
};

/**
 * An infinite, CSS-only ticker. The track holds two copies of the items and
 * slides by half its width; the duplicate is hidden from assistive tech.
 * Pauses on hover and stops under reduced motion.
 */
export function Marquee({ items, className, itemClassName }: MarqueeProps) {
  const group = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <Fragment key={`${item}-${i}`}>
          <span className={cn("px-6 md:px-10", itemClassName)}>{item}</span>
          <span aria-hidden className="text-[0.5em] opacity-70">✦</span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div className={cn("group flex overflow-hidden", className)}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
