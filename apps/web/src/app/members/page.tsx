import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MemberCard } from "@/components/members/MemberCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { memberGroups, members } from "@/content/members";

export const metadata: Metadata = {
  title: "Members",
  description: "The faculty coordinators, leadership and core team behind E-Cell REC.",
};

export default function MembersPage() {
  const hasPlaceholders = members.some((m) => m.placeholder);

  return (
    <>
      <PageHero
        titleLines={["The team that runs", "E-Cell REC"]}
        intro="Faculty coordinators guide the cell. Student leaders and the core team plan and run every event, workshop and program."
      >
        {hasPlaceholders && (
          <p className="text-muted">
            The faculty coordinators haven&apos;t been announced yet. Their names
            and photos will be added here.
          </p>
        )}
      </PageHero>

      <div className="bg-paper">
        {memberGroups.map((group) => {
          const groupMembers = members.filter((m) => m.group === group.id);
          if (groupMembers.length === 0) return null;
          return (
            <section
              key={group.id}
              aria-labelledby={`group-${group.id}`}
              className="py-16 md:py-24"
            >
              <div className="container-x">
                <h2 id={`group-${group.id}`} className="text-title font-extrabold uppercase">
                  {group.title}
                </h2>
                {group.description && <p className="mt-4 text-lead text-ink-soft">{group.description}</p>}
                <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
                  {groupMembers.map((m, i) => (
                    <li key={m.id}>
                      <MemberCard member={m} index={i} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <FinalCta
        title="Want to join the team?"
        body="Tell us your name, branch, year and which team interests you — events, design, marketing, tech, outreach, content or operations. We'll contact you when recruitment opens."
        subject="Interested in joining the E-Cell REC team"
      />
    </>
  );
}
