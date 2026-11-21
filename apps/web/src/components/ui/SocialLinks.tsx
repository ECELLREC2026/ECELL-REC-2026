import type { SocialLink } from "@/content/types";
import { cn } from "@/lib/cn";
import { SocialIcon } from "./SocialIcon";

type SocialLinksProps = {
  links: readonly SocialLink[];
  tone?: "light" | "dark";
  /** "icons" renders round icon buttons; "list" renders labelled rows. */
  variant?: "icons" | "list";
  className?: string;
};

/**
 * Social links. Entries without a URL render as non-interactive
 * "coming soon" items, so there are never dead links.
 */
export function SocialLinks({
  links,
  tone = "dark",
  variant = "icons",
  className,
}: SocialLinksProps) {
  const ring =
    tone === "dark"
      ? "border-paper/20 hover:border-lavender hover:bg-lavender hover:text-ink"
      : "border-ink/20 hover:border-ink hover:bg-ink hover:text-paper";

  if (variant === "list") {
    return (
      <ul className={cn("divide-y", tone === "dark" ? "divide-paper/15" : "divide-ink/15", className)}>
        {links.map((link) => (
          <li key={link.platform}>
            {link.url ? (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-lavender"
              >
                <span className="flex items-center gap-3">
                  <SocialIcon platform={link.platform} className="size-5" />
                  <span className="text-lg">{link.label}</span>
                </span>
                <span className="eyebrow opacity-70">Visit ↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <div className="flex items-center justify-between gap-4 py-4 opacity-60">
                <span className="flex items-center gap-3">
                  <SocialIcon platform={link.platform} className="size-5" />
                  <span className="text-lg">{link.label}</span>
                </span>
                <span className="eyebrow">Coming soon</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link) => (
        <li key={link.platform}>
          {link.url ? (
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} (opens in a new tab)`}
              className={cn("grid size-10 place-items-center rounded-full border transition-colors", ring)}
            >
              <SocialIcon platform={link.platform} />
            </a>
          ) : (
            <span
              title={`${link.label} — coming soon`}
              className={cn(
                "grid size-10 place-items-center rounded-full border opacity-50",
                tone === "dark" ? "border-paper/20" : "border-ink/20",
              )}
            >
              <SocialIcon platform={link.platform} />
              <span className="sr-only">{link.label} — coming soon</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
