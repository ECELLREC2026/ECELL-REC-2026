import { Reveal } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { Member } from "@/content/types";

/** Portrait, name, role and optional social links. */
export function MemberCard({ member, index }: { member: Member; index: number }) {
  const socials = member.socials?.filter((s) => s.url) ?? [];

  return (
    <Reveal as="article" delay={(index % 3) * 0.05}>
      <MediaFrame
        image={member.image}
        alt={member.image?.alt ?? `Portrait to be added for the ${member.role}`}
        tone={index % 2 === 0 ? "light" : "mid"}
        label="Portrait to be added"
        className="aspect-[4/5] rounded-sm"
        sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
      />
      <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{member.name}</h3>
      <p className="text-muted">{member.role}</p>
      {socials.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-4 text-sm">
          {socials.map((s) => (
            <li key={s.platform}>
              <a
                href={s.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
              >
                {s.label}
                <span className="sr-only"> — {member.name} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}
