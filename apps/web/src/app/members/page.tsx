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
        titleLines={["The team that runs", "E-Cell REC."]}
        intro="Faculty coordinators guide the cell. Student leaders and the core team plan and run every event, workshop and program."
      >
        {hasPlaceholders && (
          <p className="border-l-2 border-iris pl-4 text-muted">
            The official team hasn&apos;t been announced yet. The profiles below
            show the roles and will be updated with names and photos.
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
              className="border-t border-ink/10 py-16 md:py-24"
            >
              <div className="container-x grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <div className="lg:sticky lg:top-32">
                    <h2 id={`group-${group.id}`} className="text-heading font-medium tracking-[-0.02em]">
                      {group.title}
                    </h2>
                    <p className="mt-2 max-w-xs text-muted">{group.description}</p>
                  </div>
                </div>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 lg:col-span-9 xl:grid-cols-3">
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
