import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TagProps = {
  children: ReactNode;
  tone?: "light" | "dark" | "iris" | "outline";
  className?: string;
};

const tones = {
  light: "bg-ink/[0.06] text-ink",
  dark: "bg-paper/10 text-paper",
  iris: "bg-iris text-white",
  outline: "border border-current/25",
};

/** Compact uppercase label for categories and statuses. */
export function Tag({ children, tone = "light", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xs px-2 py-1 font-mono text-[0.6875rem] uppercase leading-none tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
