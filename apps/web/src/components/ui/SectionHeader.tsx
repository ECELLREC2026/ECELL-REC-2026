import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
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
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <Parallax speed={24} className="max-md:transform-none! lg:col-span-7">
        <Reveal>
          <h2 id={id} className="max-w-[18ch] text-title font-extrabold uppercase">
            {title}
          </h2>
        </Reveal>
      </Parallax>
      {(description || action) && (
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9">
          {description && (
            <p className="max-w-md text-lg text-muted">
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
