import { ImageReveal } from "@/components/motion/ImageReveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { Member, Tone } from "@/content/types";
import { pad } from "@/lib/cn";

const tones: Tone[] = ["iris", "plum", "lavender", "ink"];

/** Portrait card for a team member. Designed for the light members grid. */
export function MemberCard({ member, index }: { member: Member; index: number }) {
  const socials = member.socials?.filter((s) => s.url) ?? [];

  return (
    <article className="group">
      <ImageReveal delay={(index % 4) * 0.06} className="relative">
        <MediaFrame
          image={member.image}
          alt={member.image?.alt ?? `Portrait placeholder for the ${member.role}`}
          tone={tones[index % tones.length]}
          seed={index}
          zoomOnHover
          label="Portrait placeholder"
          className="aspect-[4/5] rounded-sm"
          sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
        />
        <span
          aria-hidden
          className="absolute right-3 top-3 font-mono text-xs text-white/70 mix-blend-difference"
        >
          {pad(index + 1)}
        </span>
      </ImageReveal>

      <div className="mt-5 flex items-start justify-between gap-4 border-t border-ink/10 pt-4">
        <div>
          <h3 className="font-display text-2xl font-medium tracking-[-0.03em]">
            {member.name}
          </h3>
          <p className="eyebrow mt-2 text-iris">{member.role}</p>
        </div>
        {socials.length > 0 && (
          <ul className="flex gap-1.5">
            {socials.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on ${s.label} (opens in a new tab)`}
                  className="grid size-9 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <SocialIcon platform={s.platform} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
