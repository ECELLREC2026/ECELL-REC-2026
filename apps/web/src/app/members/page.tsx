import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MemberCard } from "@/components/members/MemberCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { memberGroups, members } from "@/content/members";
import { pad } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Members",
  description: "Meet the faculty coordinators, leadership and core team behind E-Cell REC.",
};

export default function MembersPage() {
  const hasPlaceholders = members.some((m) => m.placeholder);

  return (
    <>
      <PageHero
        index="02"
        eyebrow="Members"
        tone="dark"
        titleLines={[
          "The people",
          <span key="b" className="accent text-lavender">behind</span>,
          "the movement.",
        ]}
        intro="Students and mentors who give their time to make E-Cell REC a place where ideas get serious."
        aside={
          <dl className="flex flex-wrap gap-x-10 gap-y-6">
            {memberGroups.map((g) => (
              <div key={g.id}>
                <dt className="eyebrow text-muted-dark">{g.title}</dt>
                <dd className="mt-2 font-display text-4xl font-semibold tracking-tight">
                  {pad(members.filter((m) => m.group === g.id).length)}
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      <div className="bg-paper">
        {hasPlaceholders && (
          <div className="container-x pt-14">
            <p className="flex items-start gap-3 rounded-sm border border-dashed border-iris/40 bg-lilac/50 px-5 py-4 text-sm text-ink/80">
              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-iris" />
              The official team will be announced soon. Profiles below are
              placeholders and will be replaced with real members.
            </p>
          </div>
        )}

        {memberGroups.map((group, gi) => {
          const groupMembers = members.filter((m) => m.group === group.id);
          if (groupMembers.length === 0) return null;
          return (
            <section
              key={group.id}
              aria-labelledby={`group-${group.id}`}
              className="container-x grid gap-10 border-b border-ink/10 py-20 last:border-b-0 md:py-28 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <div className="lg:sticky lg:top-32">
                  <Eyebrow index={pad(gi + 1)}>{`${groupMembers.length} ${groupMembers.length === 1 ? "person" : "people"}`}</Eyebrow>
                  <h2
                    id={`group-${group.id}`}
                    className="mt-5 font-display text-heading font-medium tracking-[-0.03em] md:text-5xl"
                  >
                    {group.title}
                  </h2>
                  <p className="mt-4 max-w-xs leading-relaxed text-muted">{group.description}</p>
                </div>
              </div>
              <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
                {groupMembers.map((m, i) => (
                  <li key={m.id} className={i % 3 === 1 ? "xl:translate-y-12" : undefined}>
                    <MemberCard member={m} index={i} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <FinalCta
        title={
          <>
            Want your face on <span className="accent">this page?</span>
          </>
        }
        body="Recruitment drives are announced on our official channels. Tell us you're interested and we'll keep you posted."
      />
    </>
  );
}
