import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  id?: string;
};

/**
 * Left-aligned section headline with an optional description and action
 * placed in an offset column.
 */
export function SectionHeader({
  title,
  description,
  action,
  tone = "light",
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <Reveal className="lg:col-span-7">
        <h2 id={id} className="max-w-[18ch] text-title font-medium tracking-[-0.03em] text-balance">
          {title}
        </h2>
      </Reveal>
      {(description || action) && (
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9">
          {description && (
            <p className={cn("max-w-md text-lg", tone === "dark" ? "text-muted-dark" : "text-muted")}>
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
