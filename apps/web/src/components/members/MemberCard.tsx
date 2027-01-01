import { Reveal } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { Member } from "@/content/types";
import { cn } from "@/lib/cn";

/** Up to two initials: from the name, or from the role while the name is a placeholder. */
function initials(member: Member) {
  const source = member.placeholder ? member.role : member.name;
  return source
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/**
 * Portrait, name, role, one-line bio and optional social links.
 * Portraits are tinted violet and return to full colour on hover or focus,
 * so photos taken anywhere still look like one set. Without a photo the
 * frame shows initials on near-black, in the same 4:5 box.
 */
export function MemberCard({
  member,
  index,
  wideOnPhone,
}: {
  member: Member;
  index: number;
  /** Alone on its row in the two-column phone grid: text sits beside the photo. */
  wideOnPhone?: boolean;
}) {
  const linkedin = member.socials?.find((s) => s.platform === "linkedin")?.url;
  const socials = member.socials?.filter((s) => s.url && s.platform !== "linkedin") ?? [];

  return (
    <Reveal as="article" delay={(index % 3) * 0.05} className={cn("group", wideOnPhone && "max-sm:grid max-sm:grid-cols-2 max-sm:items-center max-sm:gap-x-4")}>
      {/* Collage card: taped on, slightly tilted, straightens on hover/focus. */}
      <div
        className={cn(
          "relative transition-transform duration-500 ease-spring group-hover:rotate-0 group-focus-within:rotate-0",
          index % 2 ? "rotate-2" : "-rotate-2",
        )}
      >
        <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 bg-sand" />
        <MediaFrame
          image={member.image}
          alt={member.image?.alt ?? `Portrait to be added for the ${member.role}`}
          tone="dark"
          tint
          parallax={false}
          monogram={member.image ? undefined : initials(member)}
          label="Portrait to be added"
          className="aspect-[4/5] rounded-card"
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 50vw"
        />
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 z-10 grid size-11 place-items-center rounded-sm bg-sand text-accent transition-transform duration-300 ease-spring hover:-translate-y-0.5"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
              <path d="M2 8.5h4.2V22H2zM4.1 2a2.4 2.4 0 1 1 0 4.9 2.4 2.4 0 0 1 0-4.9zM9 8.5h4v1.9c.6-1.1 2-2.2 4.1-2.2 4.3 0 5 2.8 5 6.5V22h-4.2v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.4V22H9z" />
            </svg>
            <span className="sr-only">{member.name} on LinkedIn (opens in a new tab)</span>
          </a>
        )}
      </div>
      <div className={cn("mt-6", wideOnPhone && "max-sm:mt-0")}>
      <h3 className="text-heading">{member.name}</h3>
      <p className="text-accent">{member.role}</p>
      {member.bio && <p className="mt-2 text-sm text-ink-soft">{member.bio}</p>}
      {socials.length > 0 && (
        <ul className="mt-1 flex flex-wrap gap-x-4 text-sm">
          {socials.map((s) => (
            <li key={s.platform}>
              <a
                href={s.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                {s.label}
                <span className="sr-only"> — {member.name} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      </div>
    </Reveal>
  );
}
