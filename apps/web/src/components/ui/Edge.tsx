import { cn } from "@/lib/cn";

const paths = {
  /** A wide dome rising into the section above. */
  arch: "M0 120 C 360 0 1080 0 1440 120 Z",
  /** A dip: the section above sags into this one. */
  dip: "M0 0 C 360 120 1080 120 1440 0 L1440 120 L0 120 Z",
  /** The section above hangs down into this one, like a dome seen from below. */
  hang: "M0 0 L1440 0 C 1080 120 360 120 0 0 Z",
  /** A gentle S-wave. */
  wave: "M0 70 C 300 0 520 0 760 50 C 1000 100 1200 110 1440 40 L1440 120 L0 120 Z",
} as const;

/**
 * The curved seam between two colour sections. Place it as the last child
 * of a section and give it the *next* section's colour as text colour, e.g.
 * `<Edge shape="arch" className="text-charcoal" />`. Decorative.
 */
export function Edge({ shape = "arch", className, flip }: { shape?: keyof typeof paths; className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block h-[clamp(3rem,8vw,7.5rem)] w-full fill-current", flip && "-scale-x-100", className)}
    >
      <path d={paths[shape]} />
    </svg>
  );
}
