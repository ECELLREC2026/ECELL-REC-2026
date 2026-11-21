import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  index?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

/** Small monospace label, e.g. "(02) — Initiatives". */
export function Eyebrow({ index, children, className, tone = "light" }: EyebrowProps) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        tone === "dark" ? "text-muted-dark" : "text-muted",
        className,
      )}
    >
      <span aria-hidden className="inline-block size-1.5 bg-iris" />
      {index && <span aria-hidden>({index})</span>}
      <span>{children}</span>
    </p>
  );
}

type SectionHeaderProps = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  /** Heading level. Defaults to h2. */
  as?: "h2" | "h3";
};

/** Editorial section header: eyebrow + large title, with an optional aside. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  tone = "light",
  className,
  as: Heading = "h2",
}: SectionHeaderProps) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <Reveal>
          <Heading className="mt-6 max-w-[16ch] font-display text-title font-medium tracking-[-0.035em] text-balance">
            {title}
          </Heading>
        </Reveal>
      </div>
      {(description || action) && (
        <div className="flex flex-col items-start gap-6 md:col-span-4 md:justify-self-end">
          {description && (
            <p
              className={cn(
                "max-w-sm text-base leading-relaxed",
                tone === "dark" ? "text-muted-dark" : "text-muted",
              )}
            >
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
