import type { SocialLink } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Social links as plain text. Entries without a URL are shown as
 * "coming soon" rather than linking nowhere.
 */
export function SocialLinks({
  links,
  className,
  itemClassName,
}: {
  links: readonly SocialLink[];
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {links.map((link) =>
        link.url ? (
          <li key={link.platform}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("underline decoration-current/30 underline-offset-4 hover:decoration-current", itemClassName)}
            >
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ) : (
          <li key={link.platform} className={cn("opacity-60", itemClassName)}>
            {link.label} <span className="text-sm">— coming soon</span>
          </li>
        ),
      )}
    </ul>
  );
}
